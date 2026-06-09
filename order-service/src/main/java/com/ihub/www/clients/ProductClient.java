package com.ihub.www.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;

import com.ihub.www.dto.ProductResponse;

@FeignClient(name="PRODUCT-SERVICE")
public interface ProductClient 
{
	@GetMapping("/product/fetch/{id}")
	ProductResponse findByid(@PathVariable Integer id);
	
	@PutMapping("/product/reduce/{id}/{quantity}")
	
	void reduce(@PathVariable Integer id,@PathVariable Integer quantity);
}
