package com.rj.mailO.dto;

import com.rj.mailO.enums.ToneEnum;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class MailRequest {

    @NotNull( message="Name is required")
    private String toName;

    @NotBlank(message = "Description is required")
    @Size(
            min = 10,
            max = 2000,
            message = "Description must be between 10 and 2000 characters"
    )
    private String description;

    @NotNull(message = "Email Tone is required")
    private ToneEnum tone;
}