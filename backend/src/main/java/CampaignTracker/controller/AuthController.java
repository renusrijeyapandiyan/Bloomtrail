package CampaignTracker.controller;

import CampaignTracker.entity.Business;
import CampaignTracker.entity.User;
import CampaignTracker.repository.BusinessRepository;
import CampaignTracker.repository.UserRepository;
import CampaignTracker.security.AuthContext;
import CampaignTracker.security.JwtService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class AuthController {
    public record RegisterReq(@NotBlank String name, @NotBlank String business, @NotBlank @Email String email, @Size(min = 6, message = "Password must be at least 6 characters") String password) {}
    public record LoginReq(@NotBlank String email, @NotBlank String password) {}
    public record ProfileReq(@NotBlank String name, String business, String phone) {}

    private final UserRepository users;
    private final BusinessRepository businesses;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthController(UserRepository users, BusinessRepository businesses, PasswordEncoder encoder, JwtService jwt) {
        this.users = users; this.businesses = businesses; this.encoder = encoder; this.jwt = jwt;
    }

    @PostMapping("/auth/register")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> register(@Valid @RequestBody RegisterReq r) {
        String email = r.email().trim().toLowerCase();
        if (users.existsByEmail(email)) throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists");
        Business b = businesses.save(new Business(r.business().trim()));
        User u = new User();
        u.setName(r.name().trim()); u.setEmail(email); u.setPasswordHash(encoder.encode(r.password())); u.setBusinessId(b.getId());
        return session(users.save(u));
    }

    @PostMapping("/auth/login")
    public Map<String, Object> login(@Valid @RequestBody LoginReq r) {
        User u = users.findByEmail(r.email().trim().toLowerCase()).filter(x -> encoder.matches(r.password(), x.getPasswordHash()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Incorrect email or password"));
        return session(u);
    }

    @GetMapping("/auth/me")
    public Map<String, Object> me() { return userJson(currentUser()); }

    @PutMapping("/users/me")
    @Transactional
    public Map<String, Object> updateProfile(@Valid @RequestBody ProfileReq r) {
        User u = currentUser();
        u.setName(r.name().trim()); u.setPhone(r.phone());
        if (r.business() != null && !r.business().isBlank()) businesses.findById(u.getBusinessId()).ifPresent(b -> b.setName(r.business().trim()));
        return userJson(users.save(u));
    }

    private User currentUser() {
        return users.findById(AuthContext.current().userId()).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Account not found"));
    }

    private Map<String, Object> session(User u) { return Map.of("token", jwt.create(u.getId(), u.getBusinessId(), u.getEmail()), "user", userJson(u)); }

    private Map<String, Object> userJson(User u) { // never includes the password hash
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", u.getId()); m.put("name", u.getName()); m.put("email", u.getEmail()); m.put("phone", u.getPhone());
        m.put("role", "Owner"); m.put("business", businesses.findById(u.getBusinessId()).map(Business::getName).orElse(""));
        return m;
    }
}
