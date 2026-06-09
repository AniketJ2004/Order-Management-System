package com.ihub.www.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Userdto 
{
	@NotNull(message="Id is mandatory")
	private Integer id;
	@NotBlank(message="username is mandatory")
	private String username;
	@NotBlank(message="password is mandatory")
	private String password;
}
