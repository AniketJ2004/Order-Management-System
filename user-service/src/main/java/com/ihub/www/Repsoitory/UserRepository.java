package com.ihub.www.Repsoitory;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ihub.www.user.User;

@Repository
public interface UserRepository extends JpaRepository<User,Integer>
{
	Optional<User> findByUsername(String username);
}
