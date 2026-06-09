package com.ihub.www.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.ihub.www.Repsoitory.UserRepository;
import com.ihub.www.security.JwtUtil;
import com.ihub.www.user.User;

@RestController
@RequestMapping("/auth")

public class AuthController
{
	@Autowired
	private JwtUtil jwtutil;

	@Autowired
	private UserRepository userrepository;

	@Autowired
	private BCryptPasswordEncoder passwordencoder;

	@PostMapping("/login")

	public String login(

	@RequestParam String username,

	@RequestParam String password

	)
	{
		User user =

		userrepository

		.findByUsername(
		username
		)

		.orElseThrow(

		()->new RuntimeException(
		"User Not Found"
		)

		);

		if(

		passwordencoder.matches(

		password,

		user.getPassword()

		)

		)
		{
			return jwtutil.generateToken(

			user.getUsername()

			);
		}

		throw new RuntimeException(
		"Invalid Credentials"
		);
	}
}