package com.ihub.www.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ihub.www.product.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product,Integer>
{

}
