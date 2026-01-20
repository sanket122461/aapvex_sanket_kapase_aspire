-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 17, 2026 at 11:01 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `apvex`
--

-- --------------------------------------------------------

--
-- Table structure for table `contact_enquiries`
--

CREATE TABLE `contact_enquiries` (
  `id` int(11) NOT NULL,
  `name` varchar(150) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact_enquiries`
--

INSERT INTO `contact_enquiries` (`id`, `name`, `email`, `phone`, `message`, `created_at`) VALUES
(1, 'Sanket Ankush Kapase ', 'sanketkapse709@gmail.com', '8766910241', 'sanky', '2026-01-16 05:31:40'),
(2, 'sanket ankush kapassee', 'sanketkapse709@gmail.com', '8766910241', 'hiii', '2026-01-16 05:37:02'),
(3, 'sankey ', 'sanketkapse709@gmail.com', '8766910241', 'hii', '2026-01-16 05:40:27'),
(4, 'sanket ankush kapase', 'sanketkapse709@gmail.com', '8766910241', 'hiii', '2026-01-16 05:41:08'),
(5, 'sanket ankush kapassee', 'sanketkapse709@gmail.com', '8766910241', 'sasas', '2026-01-16 09:03:46');

-- --------------------------------------------------------

--
-- Table structure for table `enquiries`
--

CREATE TABLE `enquiries` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `mobile` varchar(20) NOT NULL,
  `profile` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `enquiries`
--

INSERT INTO `enquiries` (`id`, `name`, `email`, `mobile`, `profile`, `created_at`) VALUES
(1, 'sanket ', 'sanketkapse709@gmail.com', '8766910241', 'Fresher', '2026-01-16 06:39:42'),
(2, 'sanket ankush kapse', 'sanketkapse709@gmail.com', '8766910241', 'Fresher', '2026-01-16 06:49:06'),
(3, 'sanket ankush kapase', 'sanketkapse709@gmail.com', '8766910241', 'Fresher', '2026-01-16 06:50:10'),
(4, 'sanket ankush kapase', 'sanketkapse709@gmail.com', '8766910241', 'Fresher', '2026-01-16 07:02:45'),
(5, 'sanket ankush kapase', 'sanketkapse709@gmail.com', '8766910241', 'Fresher', '2026-01-16 08:07:36'),
(6, 'sanket ankush kapase', 'sanketkapse709@gmail.com', '8766910241', 'Working Professional', '2026-01-16 08:59:32'),
(7, 'sanket ankush kapse', 'sanketkapse709@gmail.com', '8766910241', 'Career Switcher', '2026-01-16 08:59:55'),
(8, 'sanket ankush kapase', 'sanketkapse709@gmail.com', '8766910241', 'Career Switcher', '2026-01-16 09:06:49'),
(9, 'sanket ankush kapasse', 'sanketkapse709@gmail.com', '8766910241', 'Working Professional', '2026-01-16 10:40:43'),
(10, 'sanket ankush kapase', 'sanketkapse709@gmail.com', '8766910241', 'Fresher', '2026-01-16 11:31:33'),
(11, 'sasasasasa', 'sas', 'sasasa', 'Fresher', '2026-01-16 12:12:30');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `contact_enquiries`
--
ALTER TABLE `contact_enquiries`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `enquiries`
--
ALTER TABLE `enquiries`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `contact_enquiries`
--
ALTER TABLE `contact_enquiries`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `enquiries`
--
ALTER TABLE `enquiries`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
