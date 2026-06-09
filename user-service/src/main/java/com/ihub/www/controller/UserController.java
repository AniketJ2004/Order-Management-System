package com.ihub.www.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ihub.www.dto.Userdto;
import com.ihub.www.service.UserService;
import com.ihub.www.user.User;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/user")
public class UserController 
{
	@Autowired
	private UserService userservice;
	
	@PostMapping("/add")
	public User addUser(@RequestBody @Valid Userdto userdto) 
	{
		return userservice.addUser(userdto);
	}
	
	@GetMapping("/fetch")
	public List<User> getAllUser()
	{
		return userservice.getAllUser();
	}
	
	@GetMapping("/fetch/{id}")
	public User findbyid(@PathVariable Integer id)
	{
		return userservice.findbyid(id);
	}
	
	@DeleteMapping("/delete/{id}")
	public String DeleteUser(@PathVariable Integer id)
	{
		return userservice.DeleteUser(id);
	}
	
	@PutMapping("/update/{id}")
	public User UpdateUser(@PathVariable Integer id,@RequestBody @Valid Userdto userdto)
	{
		return userservice.UpdateUser(id,userdto);
	}
	
	@GetMapping("/search/{username}")
	public User findUserbyUsername(@PathVariable String username)
	{
		return userservice.findUserbyUsername(username);
	}
	
	@GetMapping("/count")
	public Long CountUser()
	{
		return userservice.CountUser();
	}
}
