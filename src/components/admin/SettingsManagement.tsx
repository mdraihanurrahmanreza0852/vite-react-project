import React, { useEffect, useState } from "react";
import {
  Save,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { useLocalStorage } from "../../hooks/useLocalStorage";

/* ---------- Types / Interfaces ---------- */

interface FooterSettings {
  address: string;
  phone: string;
  email: string;
  copyrightText: string;
  socialMedia: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
}

interface LiveChatSettings {
  messenger: string;
  whatsapp: string;
}

interface BrandingSettings {
  siteName: string;
  fontSize: string;
  fontColor: string;
  fontWeight: string;
  fontFamily: string;
  logoUrl?: string | null;
}

interface TelegramSettings {
  botToken: string;
  chatIds: string[];
}

export interface SiteSettings {
  footer: FooterSettings;
  liveChat: LiveChatSettings;
  branding: BrandingSettings;
  telegram: TelegramSettings;
}

/* ---------- Defaults ---------- */

const defaultSettings: SiteSettings = {
  footer: {
    address: "123 Shopping St, City, State 12345",
    phone: "+8801616356955",
    email: "support@shophub.com",
    copyrightText: "© 2024 ShopHub. All rights reserved. Built with ❤️ for amazing shopping experience.",
    socialMedia: {
      facebook: "https://www.facebook.com/shophub",
      instagram: "https://www.instagram.com/shophub",
      twitter: "https://www.twitter.com/shophub",
    },
  },
  liveChat: {
    messenger: "https://m.me/example",
    whatsapp: "https://api.whatsapp.com/send?phone=+8801616356955",
  },
  branding: {
    siteName: "ShopHub",
    fontSize: "2xl",
    fontColor: "#2563eb",
    fontWeight: "bold",
    fontFamily: "sans",
    logoUrl: null,
  },
  telegram: {
    botToken: "",
    chatIds: [],
  },
};

/* ---------- Component ---------- */

export function SettingsManagement({ onBack }: { onBack: () => void }) {
  // site-settings in localStorage (safe merge)
  const [storedSettings, setStoredSettings] = useLocalStorage<SiteSettings>(
    "site-settings",
    defaultSettings
  );

  // formData is local working copy (merged from defaults and stored)
  const [formData, setFormData] = useState<SiteSettings>(() => ({
    ...defaultSettings,
    ...storedSettings,
    footer: {
      ...defaultSettings.footer,
      ...(storedSettings?.footer || {}),
      socialMedia: {
        ...defaultSettings.footer.socialMedia,
        ...(storedSettings?.footer?.socialMedia || {}),
      },
    },
    liveChat: { ...defaultSettings.liveChat, ...(storedSettings?.liveChat || {}) },
    branding: { ...defaultSettings.branding, ...(storedSettings?.branding || {}) },
    telegram: { ...defaultSettings.telegram, ...(storedSettings?.telegram || {}) },
  }));

  // keep formData in sync if storedSettings changes externally
  useEffect(() => {
    setFormData((prev) => ({
      ...defaultSettings,
      ...storedSettings,
      footer: {
        ...defaultSettings.footer,
        ...(storedSettings?.footer || {}),
        socialMedia: {
          ...defaultSettings.footer.socialMedia,
          ...(storedSettings?.footer?.socialMedia || {}),
        },
      },
      liveChat: { ...defaultSettings.liveChat, ...(storedSettings?.liveChat || {}) },
      branding: { ...defaultSettings.branding, ...(storedSettings?.branding || {}) },
      telegram: { ...defaultSettings.telegram, ...(storedSettings?.telegram || {}) },
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storedSettings]);

  // temporary states for logo file preview
  const [logoFile, setLogoFile] = useState<File | null>(null);

  /* ---------- Tailwind class mappings (for preview) ---------- */
  const fontSizeClasses: Record<string, string> = {
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl",
    "4xl": "text-4xl",
  };

  const fontWeightClasses: Record<string, string> = {
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold",
    extrabold: "font-extrabold",
  };

  const fontFamilyClasses: Record<string, string> = {
    sans: "font-sans",
    serif: "font-serif",
    mono: "font-mono",
  };

  /* ---------- Handlers ---------- */

  const handleInputChange = (
    section: keyof SiteSettings,
    field: string,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        // @ts-ignore - dynamic index
        [field]: value,
      },
    }));
  };

  const handleNestedInputChange = (
    section: keyof SiteSettings,
    nestedField: string,
    field: string,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        // @ts-ignore dynamic nested
        [nestedField]: {
          // @ts-ignore
          ...prev[section][nestedField],
          [field]: value,
        },
      },
    }));
  };


  // Logo upload -> set branding.logoUrl
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    setLogoFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      setFormData((prev) => ({
        ...prev,
        branding: { ...prev.branding, logoUrl: dataUrl },
      }));
    };
    reader.readAsDataURL(file);
  };

  // Save settings (merge & persist)
  const handleSave = () => {
    try {
      const updatedSettings: SiteSettings = {
        ...defaultSettings,
        ...formData,
        footer: {
          ...defaultSettings.footer,
          ...formData.footer,
          socialMedia: {
            ...defaultSettings.footer.socialMedia,
            ...(formData.footer?.socialMedia || {}),
          },
        },
        liveChat: { ...defaultSettings.liveChat, ...formData.liveChat },
        branding: { ...defaultSettings.branding, ...formData.branding },
        telegram: {
          ...defaultSettings.telegram,
          ...(formData.telegram || {}),
          botToken: (formData.telegram?.botToken || "").trim(),
          chatIds: (formData.telegram?.chatIds || []).filter(Boolean),
        },
      };

      // persist
      setStoredSettings(updatedSettings);
      setFormData(updatedSettings);
      alert("✅ Settings saved successfully!");
    } catch (error) {
      console.error("Failed to save settings:", error);
      alert("❌ Error saving settings. See console for details.");
    }
  };

  const resetToDefaults = () => {
    if (confirm("Are you sure you want to reset all settings to default values?")) {
      setFormData(defaultSettings);
      setStoredSettings(defaultSettings);
      setLogoFile(null);
    }
  };

  /* ---------- Render ---------- */
  return (
    <div className="space-y-6">
      <div>
        <button onClick={onBack} className="text-blue-600 hover:text-blue-800 mb-2">
          ← Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2">Manage website settings and configurations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Footer */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <MapPin className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">Footer Information</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea
                value={formData.footer.address}
                onChange={(e) => handleInputChange("footer", "address", e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                value={formData.footer.phone}
                onChange={(e) => handleInputChange("footer", "phone", e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                value={formData.footer.email}
                onChange={(e) => handleInputChange("footer", "email", e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Copyright Text</label>
              <textarea
                value={formData.footer.copyrightText}
                onChange={(e) => handleInputChange("footer", "copyrightText", e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="© 2024 ShopHub. All rights reserved..."
              />
            </div>

            <div>
              <h3 className="text-lg font-medium mb-2">Social Media Links</h3>
              <div className="space-y-2">
                <input
                  type="url"
                  value={formData.footer.socialMedia.facebook}
                  onChange={(e) => handleNestedInputChange("footer", "socialMedia", "facebook", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="Facebook URL"
                />
                <input
                  type="url"
                  value={formData.footer.socialMedia.instagram}
                  onChange={(e) => handleNestedInputChange("footer", "socialMedia", "instagram", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="Instagram URL"
                />
                <input
                  type="url"
                  value={formData.footer.socialMedia.twitter}
                  onChange={(e) => handleNestedInputChange("footer", "socialMedia", "twitter", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="X / Twitter URL"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Chat */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <MessageCircle className="h-5 w-5 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-900">Live Chat Settings</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Messenger</label>
              <input
                type="url"
                value={formData.liveChat.messenger}
                onChange={(e) => handleInputChange("liveChat", "messenger", e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
              <input
                type="url"
                value={formData.liveChat.whatsapp}
                onChange={(e) => handleInputChange("liveChat", "whatsapp", e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Branding (site name, preview, logo upload) */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Website Branding</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
              <input
                type="text"
                value={formData.branding.siteName}
                onChange={(e) => handleInputChange("branding", "siteName", e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Font Size</label>
                <select
                  value={formData.branding.fontSize}
                  onChange={(e) => handleInputChange("branding", "fontSize", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="lg">Large</option>
                  <option value="xl">XL</option>
                  <option value="2xl">2XL</option>
                  <option value="3xl">3XL</option>
                  <option value="4xl">4XL</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Font Weight</label>
                <select
                  value={formData.branding.fontWeight}
                  onChange={(e) => handleInputChange("branding", "fontWeight", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="normal">Normal</option>
                  <option value="medium">Medium</option>
                  <option value="semibold">Semi</option>
                  <option value="bold">Bold</option>
                  <option value="extrabold">Extra</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Font Color</label>
                <input
                  type="color"
                  value={formData.branding.fontColor}
                  onChange={(e) => handleInputChange("branding", "fontColor", e.target.value)}
                  className="w-full h-10 px-2 py-1 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Font Family</label>
                <select
                  value={formData.branding.fontFamily}
                  onChange={(e) => handleInputChange("branding", "fontFamily", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="sans">Sans</option>
                  <option value="serif">Serif</option>
                  <option value="mono">Mono</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Logo Upload</label>
              <input type="file" accept="image/*" onChange={handleLogoUpload} />
              {formData.branding.logoUrl && (
                <img src={formData.branding.logoUrl} alt="Logo preview" className="h-12 mt-2" />
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Preview</label>
              <div
                className={`p-4 border rounded-lg 
                  ${fontSizeClasses[formData.branding.fontSize] || "text-2xl"} 
                  ${fontWeightClasses[formData.branding.fontWeight] || "font-bold"} 
                  ${fontFamilyClasses[formData.branding.fontFamily] || "font-sans"}`}
                style={{ color: formData.branding.fontColor }}
              >
                {formData.branding.siteName}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Preview + Actions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Settings Preview</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-medium mb-2">Footer</h3>
            <p><strong>Address:</strong> {formData.footer.address}</p>
            <p><strong>Phone:</strong> {formData.footer.phone}</p>
            <p><strong>Email:</strong> {formData.footer.email}</p>
            <p><strong>Copyright:</strong> {formData.footer.copyrightText}</p>
          </div>

          <div>
            <h3 className="font-medium mb-2">Live Chat</h3>
            <p><strong>Messenger:</strong> {formData.liveChat.messenger || "N/A"}</p>
            <p><strong>WhatsApp:</strong> {formData.liveChat.whatsapp || "N/A"}</p>
          </div>

          <div>
            <h3 className="font-medium mb-2">Branding</h3>
            <p><strong>Site Name:</strong> {formData.branding.siteName}</p>
            <p><strong>Font Size:</strong> {formData.branding.fontSize}</p>
            <p><strong>Font Weight:</strong> {formData.branding.fontWeight}</p>
            <p><strong>Font Color:</strong> {formData.branding.fontColor}</p>
            {formData.branding.logoUrl && <img src={formData.branding.logoUrl} alt="logo preview" className="h-12 mt-2" />}
          </div>

        </div>

        <div className="flex justify-between mt-6">
          <button onClick={resetToDefaults} className="px-4 py-2 border rounded">Reset to Defaults</button>
          <button onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white rounded flex items-center space-x-2">
            <Save className="h-4 w-4"/> <span>Save Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default SettingsManagement;
