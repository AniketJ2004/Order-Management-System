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

import com.ihub.www.product.Product;
import com.ihub.www.productdto.ProductDto;
import com.ihub.www.service.ProductService;

import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins="http://localhost:5173")
@RequestMapping("/product")
public class ProductController 
{
	@Autowired
	private ProductService productservice;
	
	@PostMapping("/add")
	public Product addproduct(@RequestBody @Valid ProductDto productdto)
	{
		return productservice.addproduct(productdto);
	}
	
	@GetMapping("/fetch")
	public List<Product> getAllProduct()
	{
		return productservice.getAllProduct();
	}
	
	@GetMapping("/fetch/{id}")
	public Product findbyid(@PathVariable Integer id)
	{
		return productservice.findbyid(id);
	}
	
	@PutMapping("/update/{id}")
	public Product updateProduct(@RequestBody ProductDto productdto, @PathVariable Integer id)
	{
		return productservice.updateProduct(productdto,id);
	}
	
	@DeleteMapping("/delete/{id}")
	public String deleteProduct(@PathVariable Integer id)
	{
		return productservice.deleteProduct(id);
	}
	
	@GetMapping("/count")
	public Long countProduct()
	{
		return productservice.countProduct();
	}
	
	@PutMapping("reduce/{id}/{quantity}")
	public Product reduceQuantity(@PathVariable Integer id, @PathVariable Integer quantity)
	{
		return productservice.reduceQuantity(id,quantity);
	}
}
