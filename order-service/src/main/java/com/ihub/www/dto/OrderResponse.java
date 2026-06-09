package com.ihub.www.dto;

import lombok.Data;

@Data
public class OrderResponse 
{
	private Integer id;
	
	private UserResponse user;
	
	private ProductResponse product;
	
	private Integer quantity;
	
	private Double totalprice;
}
