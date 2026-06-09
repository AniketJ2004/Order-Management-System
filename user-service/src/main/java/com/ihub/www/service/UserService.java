package com.ihub.www.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.ihub.www.Repsoitory.UserRepository;
import com.ihub.www.dto.Userdto;
import com.ihub.www.exception.UserNotFoundException;
import com.ihub.www.user.User;

@Service
public class UserService 
{
	@Autowired
	private UserRepository userrepository;
	
	@Autowired
	private BCryptPasswordEncoder passwordencoder;
	
	public User addUser(Userdto userdto)
	{
		User user = new User();
		user.setId(userdto.getId());
		user.setUsername(userdto.getUsername());
		user.setPassword(passwordencoder.encode(userdto.getPassword()));
		
		return userrepository.save(user);
	}
	
	public List<User> getAllUser()
	{
		return userrepository.findAll();
	}
	
	public User findbyid(Integer id)
	{
		return userrepository.findById(id).orElseThrow(()->new UserNotFoundException("User Not Found"));
	}
	
	public String DeleteUser(Integer id)
	{
		 User user =
				    userrepository.findById(id)
				    .orElseThrow(
				    ()->new UserNotFoundException(
				    "User Not Found"));

				    userrepository.delete(user);

				    return "User deleted successfully";
	}
	
	public User UpdateUser(Integer id,Userdto userdto)
	{
		User user = userrepository.findById(id).orElseThrow(()->new UserNotFoundException("User Not Found"));
		
			user.setUsername(userdto.getUsername());
			user.setPassword(passwordencoder.encode(userdto.getPassword()));
			
			return userrepository.save(user);
	}
	
	public User findUserbyUsername(String username)
	{
		return userrepository.findByUsername(username).orElseThrow(()->new UserNotFoundException("User Not Found"));
	}
	
	public Long CountUser()
	{
		return userrepository.count();
	}
}
