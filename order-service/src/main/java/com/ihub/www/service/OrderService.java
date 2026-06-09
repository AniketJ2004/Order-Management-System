package com.ihub.www.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ihub.www.clients.ProductClient;
import com.ihub.www.clients.UserClient;
import com.ihub.www.dto.OrderDto;
import com.ihub.www.dto.OrderResponse;
import com.ihub.www.dto.ProductResponse;
import com.ihub.www.dto.UserResponse;
import com.ihub.www.exception.OrderNotFoundException;
import com.ihub.www.order.Order;
import com.ihub.www.repository.OrderRepository;

@Service
public class OrderService
{
	@Autowired
	private OrderRepository orderrepository;
	
	@Autowired
	private UserClient userclient;
	
	@Autowired
	private ProductClient productclient;
	
	public OrderResponse addOrder(OrderDto orderdto)
	{
		//User Validation
		
		UserResponse user = userclient.findByid(orderdto.getUserid());
		
		if(user==null)
		{
			throw new RuntimeException("User Not Found");
		}
		
		//Product Validation
		ProductResponse product = productclient.findByid(orderdto.getProductid());
		
		if(product==null)
		{
			throw new RuntimeException("Product Not Found");
		}
		
		//reduce product quantity
		productclient.reduce(orderdto.getProductid(), orderdto.getQuantity());
		
		Order order = new Order();
		order.setId(orderdto.getId());
		order.setUserid(orderdto.getUserid());
		order.setProductid(orderdto.getProductid());
		order.setQuantity(orderdto.getQuantity());
		
		Double totalprice = product.getPrice()*orderdto.getQuantity();
		
		order.setTotalprice(totalprice); 
		
		Order savedOrder = orderrepository.save(order);
		
		OrderResponse orderresponse = new OrderResponse();
		orderresponse.setId(savedOrder.getId());
		
		orderresponse.setUser(user);
		
		orderresponse.setProduct(product);
		
		orderresponse.setQuantity(savedOrder.getQuantity());
		
		orderresponse.setTotalprice(savedOrder.getTotalprice());
		
		return orderresponse;
	}
	
	public List<Order> findAllOrder()
	{
		return orderrepository.findAll();
	}
	
	public OrderResponse findbyid(Integer id)
	{	
		Order order = orderrepository.findById(id).orElseThrow(()-> new OrderNotFoundException("Order Not Found"));
		
		UserResponse user = userclient.findByid(order.getUserid());
		
		ProductResponse product = productclient.findByid(order.getProductid());
		
		OrderResponse response = new OrderResponse();
		
		response.setId(order.getId());
		
		response.setUser(user);
		
		response.setProduct(product);
		
		response.setQuantity(order.getQuantity());
		
		response.setTotalprice(order.getTotalprice());
		
		return response;
	}
	
	public Order updateOrder(OrderDto orderdto,Integer id)
	{
		Order order = orderrepository.findById(id).orElseThrow(()-> new OrderNotFoundException("Order Not Found"));
		
		order.setUserid(orderdto.getUserid());
		order.setProductid(orderdto.getProductid());
		order.setQuantity(orderdto.getQuantity());
		
		return orderrepository.save(order);
	}
	
	public String orderDelete(Integer id)
	{
		Order order = orderrepository.findById(id).orElseThrow(()-> new OrderNotFoundException("Order Not Found"));
		orderrepository.delete(order);
		return "Order Delete successfully";
	}
	
	public Long Count()
	{
		return orderrepository.count();
	}
}
