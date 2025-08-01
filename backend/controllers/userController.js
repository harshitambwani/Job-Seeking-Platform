import { catchAsyncErrors } from "../middlewares/catchAsyncError.js";
import { User } from "../models/userSchema.js";
import ErrorHandler from "../middlewares/error.js";
import { sendToken } from "../utils/jwtToken.js";
import { Job } from "../models/jobSchema.js";

export const register = catchAsyncErrors(async (req, res, next) => {
  const { name, email, phone, password, role } = req.body;
  if (!name || !email || !phone || !password || !role) {
    return next(new ErrorHandler("Please fill full form!"));
  }
  const isEmail = await User.findOne({ email });
  if (isEmail) {
    return next(new ErrorHandler("Email already registered!"));
  }
  const user = await User.create({
    name,
    email,
    phone,
    password,
    role,
  });
  sendToken(user, 201, res, "User Registered!");
});

export const login = catchAsyncErrors(async (req, res, next) => {
  const { email, password, role } = req.body;
  
  console.log(`Login attempt for email: ${email}, role: ${role}`);
  
  if (!email || !password || !role) {
    return next(new ErrorHandler("Please provide email ,password and role."));
  }
  
  const startTime = Date.now();
  
  try {
    const user = await User.findOne({ email }).select("+password");
    const dbQueryTime = Date.now() - startTime;
    console.log(`Database query time: ${dbQueryTime}ms`);
    
    if (!user) {
      return next(new ErrorHandler("Invalid Email Or Password.", 400));
    }
    
    const passwordStartTime = Date.now();
    const isPasswordMatched = await user.comparePassword(password);
    const passwordTime = Date.now() - passwordStartTime;
    console.log(`Password comparison time: ${passwordTime}ms`);
    
    if (!isPasswordMatched) {
      return next(new ErrorHandler("Invalid Email Or Password.", 400));
    }
    
    if (user.role !== role) {
      return next(
        new ErrorHandler(`User with provided email and ${role} not found!`, 404)
      );
    }
    
    const totalTime = Date.now() - startTime;
    console.log(`Total login time: ${totalTime}ms`);
    
    sendToken(user, 201, res, "User Logged In!");
  } catch (error) {
    console.error("Login error:", error);
    return next(new ErrorHandler("Login failed. Please try again.", 500));
  }
});

export const logout = catchAsyncErrors(async (req, res, next) => {
  res
    .status(201)
    .cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
    })
    .json({
      success: true,
      message: "Logged Out Successfully.",
    });
});


export const getUser = catchAsyncErrors((req, res, next) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    user,
  });
});

export const getStats = catchAsyncErrors(async (req, res, next) => {
  const liveJobs = await Job.countDocuments({ expired: false });
  const employers = await User.countDocuments({ role: "Employer" });
  const jobSeekers = await User.countDocuments({ role: "Job Seeker" });
  
  // Get unique company names from jobs
  const companies = await Job.distinct("company", { expired: false });
  
  // Get employer names
  const employerNames = await User.find({ role: "Employer" }).select("name");
  
  res.status(200).json({
    success: true,
    stats: {
      liveJobs,
      companies: companies,
      jobSeekers,
      employers,
      employerNames: employerNames.map(emp => emp.name)
    },
  });
});

export const getAllUsers = catchAsyncErrors(async (req, res, next) => {
  const { role } = req.query;
  
  let query = {};
  if (role) {
    query.role = role;
  }
  
  const users = await User.find(query).select("name email phone createdAt");
  
  res.status(200).json({
    success: true,
    users,
  });
});