import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oidc";
import { env } from "./env.js";
import { User } from "../models/User.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: env.googleClientId,
      clientSecret: env.googleClientSecret,
      callbackURL: "http://localhost:5003/api/auth/google/callback",
      scope: ["openid", "profile", "email"]
    },
    async function verify(issuer, profile, done) {
      try {
        const email = profile.emails?.[0]?.value;
        const avatar = profile.photos?.[0]?.value || "";
        const googleId = profile.id;
        const name = profile.displayName || "Google User";

        let user = await User.findOne({
          $or: [{ googleId }, { email }]
        });

        if (!user) {
          user = await User.create({
            name,
            email,
            googleId,
            avatar,
            password: ""
          });
        } else {
          user.googleId = user.googleId || googleId;
          user.avatar = avatar || user.avatar;
          user.name = user.name || name;
          await user.save();
        }

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

export default passport;


