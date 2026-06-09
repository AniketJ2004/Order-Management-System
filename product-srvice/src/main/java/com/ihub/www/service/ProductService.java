package com.ihub.www.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ihub.www.exception.InsufficientQuantityException;
import com.ihub.www.exception.ProductNotFoundException;
import com.ihub.www.product.Product;
import com.ihub.www.productdto.ProductDto;
import com.ihub.www.repository.ProductRepository;

@Service
public class ProductService 
{
	@Autowired
	private ProductRepository productrepository;
	
	public Product addproduct(ProductDto productdto)
	{
		Product product = new Product();
		product.setId(productdto.getId());
		product.setProductName(productdto.getProductName());
		product.setPrice(productdto.getPrice());
		product.setQuantity(productdto.getQuantity());
		
		return productrepository.save(product);
	}
	
	public List<Product> getAllProduct()
	{
		return productrepository.findAll();
	}
	
	public Product findbyid(Integer id)
	{
		return productrepository.findById(id).orElseThrow(()->new ProductNotFoundException("Product Not Found"));
	}
	
	public Product updateProduct(ProductDto productdto, Integer id)
	{
		Product product = productrepository.findById(id).orElseThrow(()-> new ProductNotFoundException("Product Not Found"));
		
		product.setProductName(productdto.getProductName());
		product.setPrice(productdto.getPrice());
		product.setQuantity(productdto.getQuantity());
		
		return productrepository.save(product);
	}
	
	public String deleteProduct(Integer id)
	{
		Product product = productrepository.findById(id).orElseThrow(()-> new ProductNotFoundException("Product Not Found"));
		productrepository.delete(product);
		return "Product Delete successfully";
	}
	
	public Long countProduct()
	{
		return productrepository.count();
	}
	
	public Product reduceQuantity(Integer id, Integer quantity)
	{
		Product product = productrepository.findById(id).orElseThrow(()->new ProductNotFoundException("Product Not Found"));
		
		if(product.getQuantity()<quantity)
		{
			throw new InsufficientQuantityException("Insufficent Quantity");
		}
		
		product.setQuantity(product.getQuantity()-quantity);
		
		return productrepository.save(product);
	}
}
