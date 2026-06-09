package com.ihub.www.productdto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductDto 
{
	@NotNull(message="Id is mandatroy")
	private Integer id;
	@NotBlank(message="productName is mandatroy")
	private String productName;
	@NotNull(message="price is mandatroy")
	private Double price;
	@NotNull(message="Quantity is mandatory")
	private Integer quantity;
}
