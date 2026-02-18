package br.edu.ufop.web.investments.repositories;

import br.edu.ufop.web.investments.entities.InvestmentEntity;
import br.edu.ufop.web.investments.enums.InvestmentTypeEnum;
import org.springframework.data.jpa.repository.JpaRepository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface InvestmentRepository extends JpaRepository<InvestmentEntity, UUID> {

    Optional<InvestmentEntity> findBySymbol(String symbol);

    List<InvestmentEntity> findAllByType(InvestmentTypeEnum type);

    List<InvestmentEntity> findAllByQuantityBefore(Long quantityBefore);

    List<InvestmentEntity> findAllByQuantityAfter(Long quantityAfter);

    List<InvestmentEntity> findAllByPurchasePriceBefore(BigDecimal purchasePriceBefore);

    List<InvestmentEntity> findAllByPurchasePriceAfter(BigDecimal purchasePriceAfter);
}
