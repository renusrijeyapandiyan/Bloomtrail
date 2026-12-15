package CampaignTracker.security;

import org.springframework.security.core.context.SecurityContextHolder;

/** Gives services the logged-in user's business, taken from the verified JWT, never from request data. */
public final class AuthContext {
    public record AuthUser(Long userId, Long businessId, String email) {}
    private AuthContext() {}
    public static AuthUser current() { return (AuthUser) SecurityContextHolder.getContext().getAuthentication().getPrincipal(); }
    public static Long businessId() { return current().businessId(); }
}
