package com.ihub.www.security;

import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil
{
	private final String SECRET =
	"aniket123aniket123aniket123aniket123";

	private SecretKey getKey()
	{
		return Keys.hmacShaKeyFor(
		SECRET.getBytes()
		);
	}

	public String generateToken(
	String username
	)
	{
		return Jwts.builder()

		.subject(username)

		.issuedAt(
		new Date()
		)

		.expiration(
		new Date(
		System.currentTimeMillis()
		+86400000
		)
		)

		.signWith(
		getKey()
		)

		.compact();
	}

	public String extractUsername(
	String token
	)
	{
		return Jwts.parser()

		.verifyWith(
		getKey()
		)

		.build()

		.parseSignedClaims(
		token
		)

		.getPayload()

		.getSubject();
	}
}