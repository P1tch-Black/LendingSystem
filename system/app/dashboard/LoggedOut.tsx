
import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LogIn, DollarSign } from 'lucide-react';


export default function LoggedOut() {
  const { login } = useAuth();
  const router = useRouter();

  // Use demo credentials for login
  const handleLogin = async () => {
    await login('admin@example.com', 'password');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center border-b border-gray-200 pb-6">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <DollarSign className="w-10 h-10 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">You Are Logged Out</CardTitle>
          <p className="text-gray-600 mt-2">Click below to log in again.</p>
        </CardHeader>
        <CardContent className="p-6">
          <Button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white py-6 text-lg font-semibold shadow-md"
          >
            <LogIn className="w-5 h-5 mr-2" />
            Log In as Administrator
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}