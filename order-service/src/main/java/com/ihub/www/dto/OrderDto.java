package com.ihub.www.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderDto 
{
	@NotNull(message="Id is mandatory")
	private Integer id;
	@NotNull(message="Userid is mandatory")
	private Integer userid;
	@NotNull(message="Productid is mandatory")
	private Integer productid;
	@NotNull(message="Quantity is mandatory")
	private Integer quantity;
	
}
