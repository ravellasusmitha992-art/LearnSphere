package com.learnsphere.security;
import io.jsonwebtoken.Jwts;import io.jsonwebtoken.security.Keys;import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;import org.springframework.stereotype.Service;import java.util.Date;
@Service public class JwtService {
 @Value("${app.jwt.secret}") private String secret;@Value("${app.jwt.expiration-ms}") private long expiration;
 private SecretKey key(){return Keys.hmacShaKeyFor(java.util.Base64.getDecoder().decode(secret));}
 public String generate(String email, String role){return Jwts.builder().subject(email).claim("role",role).issuedAt(new Date()).expiration(new Date(System.currentTimeMillis()+expiration)).signWith(key()).compact();}
 public String email(String token){return Jwts.parser().verifyWith(key()).build().parseSignedClaims(token).getPayload().getSubject();}
 public boolean valid(String token){try{email(token);return true;}catch(Exception e){return false;}}
}
