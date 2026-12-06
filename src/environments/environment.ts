interface RuntimeEnvironment {
  NG_APP_SUPABASE_URL?: string;
  NG_APP_SUPABASE_ANON_KEY?: string;
  /** Legacy key name kept for compatibility with the original app. */
  NG_APP_API_KEY?: string;
  NG_APP_SUPABASE_BUCKET?: string;
  NG_APP_GITHUB_URL?: string;
  NG_APP_LINKEDIN_URL?: string;
  NG_APP_CONTACT_EMAIL?: string;
  NG_APP_PROJECTS_URL?: string;
  NG_APP_RESUME_URL?: string;
}

declare global {
  interface Window {
    env?: RuntimeEnvironment;
  }
}

const runtime: RuntimeEnvironment =
  typeof window !== 'undefined' ? window.env ?? {} : {};

/** Treat empty strings and un-injected build placeholders as "not configured". */
function read(value: string | undefined): string {
  if (!value || value.startsWith('__')) {
    return '';
  }
  return value.trim();
}

export const environment = {
  production: true,

  /**
   * Supabase project used for public Storage assets.
   * The URL and anon key are public client identifiers, not service-role secrets.
   */
  supabase: {
    url:
      read(runtime.NG_APP_SUPABASE_URL) ||
      'https://wpgdxymhrtzeberswuer.supabase.co',
    anonKey:
      read(runtime.NG_APP_SUPABASE_ANON_KEY) ||
      read(runtime.NG_APP_API_KEY) ||
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwZ2R4eW1ocnR6ZWJlcnN3dWVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxOTE2ODQsImV4cCI6MjExMTc2NzY4NH0.yAfyVPBf058wB4ExjwKElJ6FNvwcuZkKB1Xi16UY7EM',
  },

  /** Public Storage bucket and the folder inside it that holds portfolio assets. */
  storage: {
    bucket: read(runtime.NG_APP_SUPABASE_BUCKET) || 'assets',
    root: 'portfolio',
  },

  /**
   * Public links. Override with NG_APP_* environment variables.
   * The email address is intentionally a placeholder until you replace it.
   */
  links: {
    github: read(runtime.NG_APP_GITHUB_URL) || 'https://github.com/HappyPetDog',
    linkedin: read(runtime.NG_APP_LINKEDIN_URL) || 'https://www.linkedin.com/in/minukai/',
    email: read(runtime.NG_APP_CONTACT_EMAIL) || 'myzinukai@gmail.com',
    projects:
      read(runtime.NG_APP_PROJECTS_URL) ||
      'https://github.com/HappyPetDog?tab=repositories',
    resume: read(runtime.NG_APP_RESUME_URL),
  },
};

export const supabaseConfigured = Boolean(
  environment.supabase.url && environment.supabase.anonKey,
);
