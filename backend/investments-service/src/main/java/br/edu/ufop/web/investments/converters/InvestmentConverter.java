package br.edu.ufop.web.investments.converters;

import br.edu.ufop.web.investments.domains.InvestmentDomain;
import br.edu.ufop.web.investments.dtos.InvestmentDTO;
import br.edu.ufop.web.investments.entities.InvestmentEntity;
import br.edu.ufop.web.investments.enums.InvestmentTypeEnum;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public class InvestmentConverter {

    //DTO --> Domain
    public static InvestmentDomain toInvestmentDomain(InvestmentDTO investmentDTO) {
        return InvestmentDomain.builder()
                .id(investmentDTO.id())
                .type(investmentDTO.type())
                .symbol(investmentDTO.symbol())
                .quantity(investmentDTO.quantity())
                .purchasePrice(investmentDTO.purchasePrice())
                .purchaseDate(investmentDTO.purchaseDate())
                .build();
    }

    //Domain --> Entity
    public static InvestmentEntity toInvestmentEntity(InvestmentDomain investmentDomain) {
        return InvestmentEntity.builder()
                .id(investmentDomain.getId())
                .type(InvestmentTypeEnum.valueByDescription(investmentDomain.getType()))
                .symbol(investmentDomain.getSymbol())
                .quantity(investmentDomain.getQuantity())
                .purchasePrice(investmentDomain.getPurchasePrice())
                .purchaseDate(investmentDomain.getPurchaseDate())
                .createdAt(investmentDomain.getCreatedAt())
                .updatedAt(investmentDomain.getUpdatedAt())
                .build();
    }

    //Entity --> Domain
    public static InvestmentDomain toInvestmentDomain(InvestmentEntity investmentEntity) {
        return InvestmentDomain.builder()
                .id(investmentEntity.getId())
                .type(investmentEntity.getType().getDescription())
                .symbol(investmentEntity.getSymbol())
                .quantity(investmentEntity.getQuantity())
                .purchasePrice(investmentEntity.getPurchasePrice())
                .purchaseDate(investmentEntity.getPurchaseDate())
                .createdAt(investmentEntity.getCreatedAt())
                .updatedAt(investmentEntity.getUpdatedAt())
                .build();
    }

    //Domain --> DTO
    public static InvestmentDTO toInvestmentDTO(InvestmentDomain investmentDomain) {
        return new InvestmentDTO(
                investmentDomain.getId(),
                investmentDomain.getType(),
                investmentDomain.getSymbol(),
                investmentDomain.getQuantity(),
                investmentDomain.getPurchasePrice(),
                investmentDomain.getPurchaseDate()
        );
    }

    //Entity --> DTO
    public static InvestmentDTO toInvestmentDTO(InvestmentEntity investmentEntity) {
        InvestmentDomain investmentDomain = InvestmentConverter.toInvestmentDomain(investmentEntity);
        return InvestmentConverter.toInvestmentDTO(investmentDomain);
    }
}
