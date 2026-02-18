package br.edu.ufop.web.investments.domains.usecases;

import br.edu.ufop.web.investments.domains.InvestmentDomain;
import br.edu.ufop.web.investments.enums.InvestmentTypeEnum;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class InvestmentUseCase {

    @Setter
    private InvestmentDomain investmentDomain;

    public void validate() {
        validateType();
        validateSymbol();
        validateQuantity();
        validatePurchasePrice();
        validatePurchaseDate();
    }

    public void validateType(){
        if (this.investmentDomain.getType() == null) {
            throw new RuntimeException("Type is null!");
        } else if (this.investmentDomain.getType().isEmpty()) {
            throw new RuntimeException("Type is empty!");
        } else if (this.investmentDomain.getType().isBlank()) {
            throw new RuntimeException("Type is blank!");
        } else if (InvestmentTypeEnum.valueByDescription(this.investmentDomain.getType()) == null) {
            throw new RuntimeException("Type does not exist!");
        }
    }

    public void validateSymbol() {
        if (this.investmentDomain.getSymbol() == null) {
            throw new RuntimeException("Symbol is null!");
        } else if (this.investmentDomain.getSymbol().isEmpty()) {
            throw new RuntimeException("Symbol is empty!");
        } else if (this.investmentDomain.getSymbol().isBlank()) {
            throw new RuntimeException("Symbol is blank!");
        }
    }

    public void validateQuantity(){
        if (this.investmentDomain.getQuantity() == null) {
            throw new RuntimeException("Quantity is null!");
        } else if (this.investmentDomain.getQuantity() == 0) {
            throw new RuntimeException("Quantity is zero!");
        } else if (this.investmentDomain.getQuantity() < 0) {
            throw new RuntimeException("Quantity is negative!");
        }
    }

    public void validatePurchasePrice() {
        if (this.investmentDomain.getPurchasePrice() == null) {
            throw new RuntimeException("Purchase price is null!");
        } else if (this.investmentDomain.getPurchasePrice().floatValue() == 0) {
            throw new RuntimeException("Purchase price is zero!");
        } else if (this.investmentDomain.getPurchasePrice().floatValue() < 0) {
            throw new RuntimeException("Purchase price is negative!");
        }
    }

    public void validatePurchaseDate() {
        if (this.investmentDomain.getPurchaseDate() == null) {
            throw new RuntimeException("Purchase date is null!");
        }
    }
}
