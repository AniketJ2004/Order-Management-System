package com.ihub.www.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.ihub.www.dto.UserResponse;

@FeignClient(name="USER-SERVICE")
public interface UserClient
{
	@GetMapping("/user/fetch/{id}")
	
	UserResponse findByid(@PathVariable Integer id);
}
