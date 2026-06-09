package com.ihub.www.user;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name="user_table")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User
{
	@Id
	private Integer id;
	@Column
	private String username;
	@Column
	@JsonIgnore
	private String password;
}
