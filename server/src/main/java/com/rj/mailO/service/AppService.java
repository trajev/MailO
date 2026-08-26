package com.rj.mailO.service;

import com.rj.mailO.dto.MailRequest;
import com.rj.mailO.dto.MailResponse;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AppService {

    private final ChatClient chatClient;

    public AppService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    private String loginUserName = "Rajeev";

    public MailResponse generateMail(MailRequest mailRequest) {
        String prompt = buildPrompt(mailRequest);
        String result = chatClient.prompt().user(prompt).call().content();
        return new MailResponse( result );
    }

    private String  buildPrompt(MailRequest mailRequest) {
        return String.format("""
            Write an email based on the following instructions:
            
            From Name: %s
            Recipient Name: %s
            Tone: %s
            Today's Date: %s
            Description of what to say: %s
            
            Please provide a suitable Subject line, followed by the email body. 
            Address the email to the recipient provided. Use [Your Name] as a placeholder for the sender.
            Do not include any extra conversational text outside of the email itself.
            """,
                loginUserName,
                mailRequest.getToName(),
                mailRequest.getTone(),
                LocalDateTime.now(),
                mailRequest.getDescription()
        );
    }

}
