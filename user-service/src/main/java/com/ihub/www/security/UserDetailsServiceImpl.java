package com.ihub.www.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.ihub.www.Repsoitory.UserRepository;
import com.ihub.www.user.User;

@Service
public class UserDetailsServiceImpl
implements UserDetailsService
{
	@Autowired
	private UserRepository userrepository;

	@Override
	public UserDetails loadUserByUsername(
	String username
	)
	throws UsernameNotFoundException
	{
		User user =
				userrepository
				.findByUsername(
				username
				)

				.orElseThrow(
				()->new UsernameNotFoundException(
				"User Not Found"
				)
				);

		return org.springframework.security
		.core.userdetails
		.User

		.withUsername(
		user.getUsername()
		)

		.password(
		user.getPassword()
		)

		.authorities(
		"USER"
		)

		.build();
	}
}