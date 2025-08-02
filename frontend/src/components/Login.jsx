import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { toast } from '../hooks/use-toast';
import { Building, User, Lock } from 'lucide-react';
import { adminCredentials, employeeCredentials } from '../mockData';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check credentials
    if (username === adminCredentials.username && password === adminCredentials.password) {
      toast({
        title: "Welcome back!",
        description: "Successfully logged in as Administrator",
      });
      onLogin('admin', { ...adminCredentials });
    } else if (username === employeeCredentials.username && password === employeeCredentials.password) {
      toast({
        title: "Welcome back!",
        description: `Successfully logged in as ${employeeCredentials.employeeData.name}`,
      });
      onLogin('employee', employeeCredentials.employeeData);
    } else {
      toast({
        title: "Login failed",
        description: "Invalid username or password",
        variant: "destructive",
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center items-center mb-4">
            <Building className="h-12 w-12 text-[#F97316]" />
            <span className="ml-2 text-3xl font-bold text-[#1F2937]">MSCAPE</span>
          </div>
          <h2 className="text-2xl font-bold text-[#1F2937]">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-[#6B7280]">
            Access your attendance dashboard
          </p>
        </div>

        <Card className="shadow-lg border-0">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl text-center text-[#1F2937]">Login</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access the system
            </CardDescription>
          </CardHeader>
          
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-[#1F2937] font-medium">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 focus:ring-[#F97316] focus:border-[#F97316]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-[#1F2937] font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 focus:ring-[#F97316] focus:border-[#F97316]"
                    required
                  />
                </div>
              </div>

              <div className="text-xs text-[#6B7280] bg-[#FED7AA] p-3 rounded-lg">
                <div className="font-semibold text-[#F97316] mb-1">Demo Credentials:</div>
                <div>Admin: MasterAdmin / pass</div>
                <div>Employee: user / pass</div>
              </div>
            </CardContent>

            <CardFooter>
              <Button
                type="submit"
                className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white transition-colors duration-200"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </Button>
            </CardFooter>
          </form>
        </Card>

        <div className="text-center">
          <p className="text-xs text-[#6B7280]">
            © 2024 MSCAPE. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;