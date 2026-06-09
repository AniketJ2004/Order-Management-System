package com.ihub.www.dto;

import lombok.Data;

@Data
public class ProductResponse 
{
	private Integer id;
	private String productName;
	private Double price;
	private Integer quantity;
}
