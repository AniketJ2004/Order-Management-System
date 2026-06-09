package com.ihub.www.exception;

public class ProductNotFoundException extends RuntimeException
{
	public ProductNotFoundException(String message)
	{
		super(message);
	}
}
