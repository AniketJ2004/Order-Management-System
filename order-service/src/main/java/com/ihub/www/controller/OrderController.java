package com.ihub.www.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ihub.www.dto.OrderDto;
import com.ihub.www.dto.OrderResponse;
import com.ihub.www.order.Order;
import com.ihub.www.service.OrderService;

import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins="http://localhost:5173")
@RequestMapping("/order")
public class OrderController 
{
	@Autowired
	private OrderService orderservice;
	
	@PostMapping("/add")
	public OrderResponse addOrder(@RequestBody @Valid OrderDto orderdto)
	{
		return orderservice.addOrder(orderdto);
	}
	
	@GetMapping("/fetch")
	public List<Order> findAllOrder()
	{
		return orderservice.findAllOrder();
	}
	
	@GetMapping("/fetch/{id}")
	public OrderResponse findbyid(@PathVariable Integer id)
	{
		return orderservice.findbyid(id);
	}
	
	@PutMapping("/update/{id}")
	public Order updateOrder(@RequestBody @Valid OrderDto orderdto,@PathVariable Integer id)
	{
		return orderservice.updateOrder(orderdto,id);
	}
	
	@DeleteMapping("/delete/{id}")
	public String orderDelete(@PathVariable Integer id)
	{
		return orderservice.orderDelete(id);
	}
	
	@GetMapping("/count")
	public Long Count()
	{
		return orderservice.Count();
	}
}
