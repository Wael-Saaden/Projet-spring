package com.iit.formation.config;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    // ================= USERS EN MÉMOIRE =================
    @Bean
    public UserDetailsService userDetailsService() {

        UserDetails admin = User.withUsername("admin")
                .password("{noop}admin")
                .roles("ADMIN")
                .build();

        UserDetails formateur = User.withUsername("formateur")
                .password("{noop}formateur")
                .roles("FORMATEUR")
                .build();

        UserDetails etudiant = User.withUsername("etudiant")
                .password("{noop}etudiant")
                .roles("ETUDIANT")
                .build();

        return new InMemoryUserDetailsManager(admin, formateur, etudiant);
    }

    // ================= SECURITY CONFIG =================
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            // CSRF désactivé (ok pour projet académique)
            .csrf(csrf -> csrf.disable())

            // ================= AUTORISATIONS =================
            .authorizeHttpRequests(auth -> auth

                // 🔥 TRÈS IMPORTANT : login doit être PUBLIC
                .requestMatchers(
                        "/login",
                        "/index",
                        "/",
                        "/css/**",
                        "/js/**",
                        "/images/**",
                        "/webjars/**"
                ).permitAll()

                // API
                .requestMatchers("/api/**").permitAll()

                // ====== COURS ======
                .requestMatchers(HttpMethod.GET, "/cours/**")
                    .hasAnyRole("ADMIN", "FORMATEUR", "ETUDIANT")

                .requestMatchers("/cours/**")
                    .hasAnyRole("ADMIN", "FORMATEUR")

                // ====== EMPLOI DU TEMPS ======
                .requestMatchers("/emploi-du-temps/**")
                    .hasAnyRole("ADMIN", "FORMATEUR", "ETUDIANT")

                // ====== ADMIN ======
                .requestMatchers(
                        "/etudiants/**",
                        "/formateurs/**",
                        "/seances/**",
                        "/inscriptions/**"
                ).hasRole("ADMIN")

                // Toute autre requête → authentifiée
                .anyRequest().authenticated()
            )

            // ================= LOGIN =================
            .formLogin(form -> form
                .loginPage("/login")
                .loginProcessingUrl("/login")
                .defaultSuccessUrl("/home", true)
                .failureUrl("/login?error=true")
                .permitAll()
            )

            // ================= LOGOUT =================
            .logout(logout -> logout
                .logoutUrl("/logout")
                .logoutSuccessUrl("/index")
                .invalidateHttpSession(true)
                .clearAuthentication(true)
                .permitAll()
            );

        return http.build();
    }
}
