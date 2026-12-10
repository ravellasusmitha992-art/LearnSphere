package com.learnsphere.service;
import com.learnsphere.dto.ProfileRequest;
import com.learnsphere.model.User;
import com.learnsphere.repo.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
@Service public class ProfileService {
 private final CurrentUser current; private final UserRepository users;
 public ProfileService(CurrentUser c,UserRepository u){current=c;users=u;}
 public Map<String,Object> read(){return view(current.get());}
 @Transactional public Map<String,Object> update(ProfileRequest r){User u=current.get();String url=Objects.toString(r.avatarUrl(),"").trim();if(!url.isEmpty()&&!url.matches("(?i)^https?://[^\\s]+$"))throw new IllegalArgumentException("Avatar must be an HTTP or HTTPS URL");u.setFullName(r.fullName().trim());u.setHeadline(Objects.toString(r.headline(),"").trim());u.setAvatarUrl(url);return view(users.save(u));}
 private Map<String,Object> view(User u){return Map.of("fullName",u.getFullName(),"email",u.getEmail(),"role",u.getRole().name(),"headline",Objects.toString(u.getHeadline(),""),"avatarUrl",Objects.toString(u.getAvatarUrl(),""));}
}
