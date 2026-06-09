package com.ihub.www.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ihub.www.order.Order;

@Repository
public interface OrderRepository extends JpaRepository<Order,Integer>
{

}
