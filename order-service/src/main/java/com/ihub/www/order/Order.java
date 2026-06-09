package com.ihub.www.order;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name="order_table")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order
{
	@Id
	private Integer id;
	@Column
	private Integer userid;
	@Column
	private Integer productid;
	@Column
	private Integer quantity;
	@Column
	private Double totalprice;
}
