package com.rj.mailO.controller;

import com.rj.mailO.dto.MailRequest;
import com.rj.mailO.dto.MailResponse;
import com.rj.mailO.service.AppService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class AppController {


    @Autowired
    private AppService appService;

    @PostMapping("/generateMail")
    public MailResponse generateMail(@Valid @RequestBody MailRequest request) {
        return appService.generateMail( request );
    }

}
