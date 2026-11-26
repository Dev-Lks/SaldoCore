package cc.contas.api_contas.dto;

import java.time.Instant;
import java.util.Map;

/**
 * Standardized error payload returned by the global exception handler.
 */
public record ApiErrorResponse(
        int status,
        String message,
        Map<String, String> details,
        Instant timestamp
) {
}
