package in.zeoza;

import java.util.*;
import java.util.concurrent.CopyOnWriteArrayList;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@SpringBootApplication
@RestController
@RequestMapping("/api")
public class ZeozaApplication {
  record Lead(String name, String phone, String email, String service, String message) {}
  private final List<Lead> leads = new CopyOnWriteArrayList<>();

  public static void main(String[] a) { SpringApplication.run(ZeozaApplication.class, a); }

  @PostMapping("/leads")
  Map<String, String> addLead(@RequestBody Lead l) {
    if (l.name() == null || l.name().isBlank() || l.phone() == null || !l.phone().matches("[6-9]\\d{9}"))
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Enter a name and a valid 10-digit mobile number");
    leads.add(l);
    System.out.println("NEW LEAD: " + l); // TODO: save to MySQL/PostgreSQL and email your team
    return Map.of("status", "ok");
  }

  @GetMapping("/health") String health() { return "ok"; }
}
