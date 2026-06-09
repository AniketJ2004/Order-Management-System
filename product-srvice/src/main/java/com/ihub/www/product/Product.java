package com.ihub.www.product;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name="product_table")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product 
{
	@Id
	private Integer id;
	@Column
	private String productName;
	@Column
	private Double price;
	@Column
	private Integer quantity;
}
