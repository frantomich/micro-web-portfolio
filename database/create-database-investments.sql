
-- Script to create the database and user for the investments portfolio service.

CREATE USER "user-investments" WITH PASSWORD 'bazinga123';

CREATE DATABASE "db-investments" OWNER "user-investments";
