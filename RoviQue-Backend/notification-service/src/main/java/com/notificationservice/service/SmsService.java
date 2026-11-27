package com.notificationservice.service;

import com.notificationservice.dto.SmsRequest;
import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class SmsService {

    @Value("${twilio.phone.number}")
    private String fromPhoneNumber;

    public String sendSms(SmsRequest smsRequest) {

        Message message = Message.creator(
                new PhoneNumber(smsRequest.getTo()),
                new PhoneNumber(fromPhoneNumber),
                "sms_order_confirmation"
        ).create();

        System.out.println("SMS sent successfully!");
        System.out.println("Message SID: " + message.getSid());

        return message.getSid();
    }
}