package com.proyecto.analitica.repository;

import com.proyecto.analitica.entity.ClienteIn;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ClienteInRepository extends JpaRepository<ClienteIn, Integer> {
    // ya no necesitamos findFirstByIdCliente porque id_cliente es el @Id
}
