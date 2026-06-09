package com.ihub.www.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.ihub.www.security.JwtFilter;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class SecurityConfig
{
	@Autowired
	private JwtFilter jwtfilter;
	
	@Bean
	public SecurityFilterChain securityFilterChain(
			HttpSecurity http)
			throws Exception
	{
		http
		.cors(cors->{})
		.csrf(csrf->csrf.disable())

		.authorizeHttpRequests(
		auth->auth

		.requestMatchers(
				"/user/add",
				"/auth/**",
				"/user/fetch/**",
				"/user/count",
				"/swagger-ui/**",
				"/v3/api-docs/**"
				)

		.permitAll()

		.anyRequest()

		.authenticated()

		);
		http.addFilterBefore(
				jwtfilter,
				UsernamePasswordAuthenticationFilter.class
				);

				return http.build();
	}
	
	@Bean
	public OpenAPI customOpenAPI()
	{
		return new OpenAPI()

		.info(

		new Info()

		.title(
		"User Service API"
		)

		.version(
		"1.0"
		)

		)

		.components(

		new io.swagger.v3.oas.models
		.Components()

		.addSecuritySchemes(

		"bearerAuth",

		new io.swagger.v3.oas.models
		.security
		.SecurityScheme()

		.type(

		io.swagger.v3.oas.models
		.security
		.SecurityScheme.Type.HTTP

		)

		.scheme(
		"bearer"
		)

		.bearerFormat(
		"JWT"
		)
		)

		)

		.addSecurityItem(

		new io.swagger.v3.oas.models
		.security
		.SecurityRequirement()

		.addList(
		"bearerAuth"
		)

		);
	}
	
	@Bean
	public BCryptPasswordEncoder passwordEncoder()
	{
		return new BCryptPasswordEncoder();
	}
	
	@Bean
	public org.springframework.web.cors.CorsConfigurationSource
	corsConfigurationSource()
	{
		org.springframework.web.cors.CorsConfiguration config =
		new org.springframework.web.cors.CorsConfiguration();

		config.addAllowedOrigin(
		"http://localhost:5173"
		);

		config.addAllowedMethod("*");

		config.addAllowedHeader("*");

		org.springframework.web.cors
		.UrlBasedCorsConfigurationSource source =
		new org.springframework.web.cors
		.UrlBasedCorsConfigurationSource();

		source.registerCorsConfiguration(
		"/**",
		config
		);

		return source;
	}
}
