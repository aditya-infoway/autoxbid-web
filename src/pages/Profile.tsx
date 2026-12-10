import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  Car,
  Gavel,
  ShieldCheck,
  Trophy,
  Wallet,
  ShoppingBag,
  FileText,
  Bell,
  HelpCircle,
  Settings,
  Mail,
  Phone,
  MapPin,
  Building2,
  CreditCard,
  LogOut,
  ArrowLeft,
  Camera,
} from "lucide-react";
import {
  Get,
  Post,
  getImageUrl,
  toasterrormsg,
  toastsuccessmsg,
} from "../../ApiHelper";

interface BuyerProfile {
  buyerId: number;
  fullName: string;
  email: string;
  mobile: string;
  buyerType: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  profilePhoto: string | null;
  businessName?: string;
  businessType?: string;
  gst?: string;
  accountNumber: string;
  ifsc: string;
  bankName: string;
  accountHolder: string;
  created: string;
}

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<BuyerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"personal" | "kyc">("personal");

  // Profile Photo Update State
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = (await Get("website/buyer/profile", {}, true)) as {
          data?: { success?: boolean; data?: BuyerProfile };
        };
        if (res.data?.success && res.data.data) {
          setProfile(res.data.data);
        } else {
          toasterrormsg("Failed to load profile.");
        }
      } catch {
        toasterrormsg("Session expired. Please login again.");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("buyerAuthToken");
    navigate("/login");
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      // The name MUST match the backend field name
      formData.append("profilePhoto", file);

      const res = await Post("website/buyer/update-photo", formData, true);
      const resData = res.data as {
        success: boolean;
        message: string;
        profilePhoto?: string;
      };

      if (resData.success) {
        setProfile((prev) =>
          prev ? { ...prev, profilePhoto: resData.profilePhoto || "" } : null,
        );
        toastsuccessmsg("Profile photo updated!");
      }
    } catch (error) {
      console.error(error);
      toasterrormsg("Failed to update photo.");
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-pulse text-brand-600 font-semibold">
          Loading profile...
        </div>
      </div>
    );
  }

  if (!profile) return null;

  const initials = profile.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="container-page max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-600 mb-6 transition"
        >
          <ArrowLeft className="size-4" /> Back to Home
        </Link>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* LEFT SIDEBAR */}
          <div className="w-full lg:w-64 shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                <div className="size-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-brand-950 truncate">
                    {profile.fullName}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {profile.email}
                  </p>
                </div>
              </div>

              <nav className="p-2 space-y-1">
                {/* Dashboard is typically the default active state */}
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg  text-slate-600 hover:bg-slate-50 font-semibold text-sm transition">
                  <LayoutDashboard className="size-4" /> Dashboard
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-brand-50 text-brand-700 font-medium text-sm transition">
                  <User className="size-4" /> My Profile
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition">
                  <Car className="size-4" /> Browse Vehicles
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition">
                  <Gavel className="size-4" /> Auctions
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition">
                  <ShieldCheck className="size-4" /> My Bids
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition">
                  <Trophy className="size-4" /> Won Auctions
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition">
                  <Wallet className="size-4" /> My Wallet
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition">
                  <ShoppingBag className="size-4" /> My Orders
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition">
                  <FileText className="size-4" /> My Documents
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition">
                  <Bell className="size-4" /> Notifications
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition">
                  <HelpCircle className="size-4" /> Support & Help
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition">
                  <Settings className="size-4" /> Setting & Logout
                </button>
              </nav>

              <div className="p-2 border-t border-slate-100 mt-2">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 font-semibold text-sm transition"
                >
                  <LogOut className="size-4" /> Logout
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              {/* Cover */}
              <div className="h-32 bg-brand-600"></div>

              <div className="px-6 sm:px-8 pb-8">
                {/* Avatar Header */}
                <div className="relative flex flex-col sm:flex-row sm:items-end gap-6 -mt-12 mb-8">
                  <div className="relative group">
                    {profile.profilePhoto ? (
                      <img
                        src={getImageUrl(profile.profilePhoto)}
                        alt={profile.fullName}
                        className="size-28 rounded-2xl border-4 border-white object-cover bg-white shadow-md"
                      />
                    ) : (
                      <div className="size-28 rounded-2xl border-4 border-white bg-brand-100 text-brand-700 flex items-center justify-center text-4xl font-bold shadow-md">
                        {initials}
                      </div>
                    )}

                    {/* Upload Button */}
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                      className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md text-brand-600 hover:bg-slate-50 transition border border-slate-200"
                    >
                      <Camera className="size-4" />
                    </button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>

                  <div className="pb-2">
                    <h1 className="text-2xl font-extrabold text-brand-950">
                      {profile.fullName}
                    </h1>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700 capitalize">
                        {profile.buyerType}
                      </span>
                      <span className="text-sm text-slate-500 font-medium">
                        ID: #{profile.buyerId}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-slate-200 mb-6 gap-6">
                  <button
                    onClick={() => setActiveTab("personal")}
                    className={`pb-3 text-sm font-bold transition border-b-2 ${activeTab === "personal" ? "border-brand-600 text-brand-700" : "border-transparent text-slate-500 hover:text-slate-700"}`}
                  >
                    Personal Info
                  </button>
                  <button
                    onClick={() => setActiveTab("kyc")}
                    className={`pb-3 text-sm font-bold transition border-b-2 ${activeTab === "kyc" ? "border-brand-600 text-brand-700" : "border-transparent text-slate-500 hover:text-slate-700"}`}
                  >
                    KYC & Bank
                  </button>
                </div>

                {/* Tab Content: Personal */}
                {activeTab === "personal" && (
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <Mail className="size-5 text-brand-500 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Email
                        </p>
                        <p className="text-sm font-medium text-brand-950 mt-0.5">
                          {profile.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="size-5 text-brand-500 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Mobile
                        </p>
                        <p className="text-sm font-medium text-brand-950 mt-0.5">
                          +91 {profile.mobile}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 md:col-span-2">
                      <MapPin className="size-5 text-brand-500 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Address
                        </p>
                        <p className="text-sm font-medium text-brand-950 mt-0.5">
                          {profile.address}, {profile.city}, {profile.state} -{" "}
                          {profile.pincode}
                        </p>
                      </div>
                    </div>

                    {profile.buyerType === "dealer" && (
                      <>
                        <div className="flex items-start gap-3">
                          <Building2 className="size-5 text-brand-500 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                              Business Name
                            </p>
                            <p className="text-sm font-medium text-brand-950 mt-0.5">
                              {profile.businessName || "N/A"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <FileText className="size-5 text-brand-500 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                              GST Number
                            </p>
                            <p className="text-sm font-medium text-brand-950 mt-0.5">
                              {profile.gst || "N/A"}
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Tab Content: KYC & Bank */}
                {activeTab === "kyc" && (
                  <div className="space-y-6">
                    <div className="flex items-start gap-3">
                      <CreditCard className="size-5 text-brand-500 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Bank Details
                        </p>
                        <p className="text-sm font-bold text-brand-950 mt-1">
                          {profile.bankName}
                        </p>
                        <p className="text-sm text-slate-600 mt-1">
                          A/C: ****{profile.accountNumber.slice(-4)}
                        </p>
                        <p className="text-sm text-slate-600">
                          IFSC: {profile.ifsc}
                        </p>
                        <p className="text-sm text-slate-600">
                          Holder: {profile.accountHolder}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 px-4 py-3 bg-green-50 text-green-700 rounded-lg border border-green-100 w-fit">
                      <ShieldCheck className="size-5" />
                      <span className="text-sm font-bold">
                        KYC Documents Verified
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
