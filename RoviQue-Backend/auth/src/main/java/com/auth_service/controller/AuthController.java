package com.auth_service.controller;


import com.auth_service.dto.APIResponse;
import com.auth_service.dto.LoginDto;
import com.auth_service.dto.UserDto;
import com.auth_service.entity.User;
import com.auth_service.repository.UserRepository;
import com.auth_service.service.JwtService;
import com.auth_service.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/auth")
/**
 * REST controller that exposes the AuthController HTTP API.
 */
public class AuthController {
    private UserService userService;
    private UserRepository userRepository;
    private AuthenticationManager authenticationManager;
    private JwtService jwtService;

    // Creates this AuthController with its required collaborators.
    public AuthController(UserService userService, UserRepository userRepository, AuthenticationManager authenticationManager, JwtService jwtService){
        this.userService = userService;
        this.userRepository = userRepository;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @PostMapping("/store_signup")
    // Executes this component operation for the current request.
    public ResponseEntity<APIResponse<String>> newStore(@RequestBody UserDto userDto){
        APIResponse<String> response = new APIResponse<>();
        // Reject duplicate identity fields before attempting to create the store account.
        if(userRepository.existsByEmail(userDto.getEmail())){
            response.setData("Error");
            response.setStatus(500);
            response.setMessage("Email id already exists.");
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        if(userRepository.existsByUsername(userDto.getUsername())){
            response.setData("Error");
            response.setStatus(500);
            response.setMessage("Username id already exists.");
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        // Store accounts receive the role used by the authorization rules.
        userDto.setRole("ROLE_STORE");
        userService.addUser(userDto);
        response.setData("Done");
        response.setStatus(201);
        response.setMessage("Record Saved!");
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/customer_signup")
    // Executes this component operation for the current request.
    public ResponseEntity<APIResponse<String>> newCustomer(@RequestBody UserDto userDto){
        APIResponse<String> response = new APIResponse<>();
        // The same uniqueness checks protect customer accounts from conflicting records.
        if(userRepository.existsByEmail(userDto.getEmail())){
            response.setData("Error");
            response.setStatus(500);
            response.setMessage("Email id already exists.");
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        if(userRepository.existsByUsername(userDto.getUsername())){
            response.setData("Error");
            response.setStatus(500);
            response.setMessage("Username id already exists.");
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        // Set the customer role on the server so clients cannot choose a privileged role.
        userDto.setRole("ROLE_CUSTOMER");
        userService.addUser(userDto);
        response.setData("Done");
        response.setStatus(201);
        response.setMessage("Record Saved!");
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }


    @PostMapping("/login")
    // Executes this component operation for the current request.
    public ResponseEntity<APIResponse<String>> loginUser(@RequestBody LoginDto loginDto){

        APIResponse<String> response = new APIResponse<>();

        // Wrap the supplied credentials in Spring Security's authentication request object.
        UsernamePasswordAuthenticationToken authenticationToken =
                new UsernamePasswordAuthenticationToken(loginDto.getUsername(),loginDto.getPassword());

        // CHANGED: Catch AuthenticationException so wrong username/password returns a clean 401 JSON message instead of an unhandled exception.
        try {
            Authentication authentication = authenticationManager.authenticate(authenticationToken);

            // Only issue a signed JWT after Spring Security confirms the credentials.
            if(authentication.isAuthenticated()){
                // CHANGED: Fetch the user's actual stored role instead of hardcoding "ROLE_STORE" so ROLE_CUSTOMER and ROLE_STORE are accurately reflected in the JWT.
                User authenticatedUser = userRepository.findByUsername(loginDto.getUsername());
                String role = (authenticatedUser != null && authenticatedUser.getRole() != null)
                        ? authenticatedUser.getRole()
                        : "ROLE_CUSTOMER";
                String token = jwtService.generateToken(loginDto.getUsername(), role);
                response.setData(token);
                response.setStatus(200);
                response.setMessage("User has LoggedIn!");
                return new ResponseEntity<>(response, HttpStatusCode.valueOf(response.getStatus()));
            }
        } catch (AuthenticationException ex) {
            response.setData("Failed");
            response.setStatus(401);
            response.setMessage("Username or password did not match.");
            return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
        }
        response.setData("Failed");
        response.setStatus(401);
        response.setMessage("Username or password did not match.");
        return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
    }

    @GetMapping("/get-user")
    // Returns the current value needed by the caller.
    public User getUser(@RequestParam String username) {
        // This endpoint is used by downstream services to resolve the authenticated user.
        return userRepository.findByUsername(username);
    }
}
