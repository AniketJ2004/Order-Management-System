package com.ihub.www.exception;

public class InsufficientQuantityException extends RuntimeException
{
	public InsufficientQuantityException(String message)
	{
		super(message);
	}
}
