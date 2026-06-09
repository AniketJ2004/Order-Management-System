package com.ihub.www.security;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter
extends OncePerRequestFilter
{
	@Autowired
	private JwtUtil jwtutil;
	
	@Autowired
	private UserDetailsServiceImpl userdetailsservice;
	
	@Override
	protected void doFilterInternal(
	HttpServletRequest request,

	HttpServletResponse response,

	FilterChain filterChain

	)

	throws ServletException,
	IOException
	{

		String auth =
				request.getHeader(
				"Authorization"
				);
		
				if(
				auth!=null
				&&
				auth.startsWith(
				"Bearer "
				)
				)
				{
					
					String token =
					auth.substring(7);

					String username =
					jwtutil.extractUsername(
					token
					);
					
					UserDetails user =
							userdetailsservice
							.loadUserByUsername(
							username
							);

							UsernamePasswordAuthenticationToken authToken =
							new UsernamePasswordAuthenticationToken(

							user,

							null,

							user.getAuthorities()

							);

							SecurityContextHolder
							.getContext()

							.setAuthentication(
							authToken
							);
				}

		filterChain.doFilter(
		request,
		response
		);
	}
}