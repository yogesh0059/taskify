import { useState } from "react";
import { Mail, MapPin, Globe, Edit3, Save } from "lucide-react";

const ProfilePage = () => {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "John Doe",
    title: "Senior UI/UX Designer",
    email: "john@taskify.com",
    location: "San Francisco, CA",
    website: "johndoe.design",
    bio: "Passionate freelance designer with 8+ years of experience crafting digital products for startups and enterprises. Specialized in SaaS dashboards, mobile apps, and brand identity.",
  });

  const skills = ["UI/UX Design", "React", "Tailwind CSS", "Figma", "Branding", "Prototyping"];

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Profile</h2>
        <p className="text-muted-foreground mt-1">Manage your personal information.</p>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-card p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-primary-foreground text-xl font-bold">JD</span>
            </div>
            <div>
              {editing ? (
                <input
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="text-lg font-semibold text-foreground bg-secondary rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-ring"
                />
              ) : (
                <h3 className="text-lg font-semibold text-foreground">{profile.name}</h3>
              )}
              <p className="text-sm text-muted-foreground">{profile.title}</p>
            </div>
          </div>
          <button
            onClick={() => setEditing(!editing)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            {editing ? <><Save className="w-3 h-3" />Save</> : <><Edit3 className="w-3 h-3" />Edit</>}
          </button>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground"><Mail className="w-4 h-4" />{profile.email}</div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="w-4 h-4" />{profile.location}</div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground"><Globe className="w-4 h-4" />{profile.website}</div>
        </div>

        <div className="mb-6">
          <h4 className="text-sm font-medium text-foreground mb-2">About</h4>
          {editing ? (
            <textarea
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full text-sm text-muted-foreground bg-secondary rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-ring resize-none h-24"
            />
          ) : (
            <p className="text-sm text-muted-foreground leading-relaxed">{profile.bio}</p>
          )}
        </div>

        <div>
          <h4 className="text-sm font-medium text-foreground mb-2">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
