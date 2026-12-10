package com.learnsphere.config;
import com.learnsphere.security.JwtFilter;import org.springframework.context.annotation.*;import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;import org.springframework.security.config.http.SessionCreationPolicy;import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;import org.springframework.security.crypto.password.PasswordEncoder;import org.springframework.security.web.SecurityFilterChain;import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;import org.springframework.web.cors.*;
import java.util.List;
@Configuration public class SecurityConfig {
 @Bean PasswordEncoder passwordEncoder(){return new BCryptPasswordEncoder();}
 @Bean SecurityFilterChain chain(HttpSecurity h,JwtFilter jwt)throws Exception{return h.csrf(c->c.disable()).cors(c->c.configurationSource(cors())).sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
 .authorizeHttpRequests(a->a.requestMatchers("/api/auth/**","/error").permitAll()
 .requestMatchers(HttpMethod.GET,"/api/courses/**").authenticated()
 .requestMatchers(HttpMethod.POST,"/api/courses/*/enroll").hasRole("STUDENT")
 .requestMatchers("/api/courses/**").hasAnyRole("INSTRUCTOR","ADMIN")
 .requestMatchers("/api/lesson-management/**").hasAnyRole("INSTRUCTOR","ADMIN")
 .requestMatchers("/api/bookmarks/**","/api/goals/**","/api/notes/**","/api/study-sessions/**","/api/flashcards/**","/api/study-tasks/**","/api/resources/**","/api/study-analytics/**","/api/journal/**","/api/exam-reminders/**","/api/milestones/**").hasRole("STUDENT")
 .requestMatchers("/api/users/**").hasRole("ADMIN")
 .anyRequest().authenticated()).exceptionHandling(e->e.authenticationEntryPoint((req,res,ex)->res.sendError(401)).accessDeniedHandler((req,res,ex)->res.sendError(403))).addFilterBefore(jwt,UsernamePasswordAuthenticationFilter.class).build();}
 @Bean CorsConfigurationSource cors(){CorsConfiguration c=new CorsConfiguration();c.setAllowedOrigins(List.of("http://localhost:5173"));c.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE","OPTIONS"));c.setAllowedHeaders(List.of("*"));c.setAllowCredentials(true);UrlBasedCorsConfigurationSource s=new UrlBasedCorsConfigurationSource();s.registerCorsConfiguration("/**",c);return s;}
}
