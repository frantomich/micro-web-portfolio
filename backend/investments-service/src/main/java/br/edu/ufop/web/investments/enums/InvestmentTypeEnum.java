package br.edu.ufop.web.investments.enums;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.Arrays;

@Getter
@AllArgsConstructor
@JsonFormat(shape = JsonFormat.Shape.OBJECT)
public enum InvestmentTypeEnum {

    ACAO(1, "Ação"),
    CRIPTO(2, "Criptoativo"),
    FUNDO(3, "Fundo de Investimento"),
    FIXA(4, "Renda Fixa"),
    COMMODITY(5, "Commodity"),
    ETF(6, "ETF"),
    OUTRO(7, "Outro");

    private Integer id;
    private String description;

    public String getName() {
        return this.name();
    }

    public static InvestmentTypeEnum valueByDescription(String description){
        return Arrays.stream(InvestmentTypeEnum.values())
                .filter(type -> type.getDescription().equalsIgnoreCase(description))
                .findFirst().orElse(null);
    }

}
