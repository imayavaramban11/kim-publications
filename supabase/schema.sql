-- Kim Publications production schema. Run in the Supabase SQL editor.
create extension if not exists "uuid-ossp";
create table authors(id uuid primary key default uuid_generate_v4(),name text not null,bio text,image text,social_links jsonb default '{}',created_at timestamptz default now());
create table books(id uuid primary key default uuid_generate_v4(),title text not null,slug text unique not null,description text,author_id uuid references authors on delete set null,isbn text unique,category text,price numeric(10,2) not null check(price>=0),cover_image text,publication_date date,rating numeric(2,1) default 0,created_at timestamptz default now());
create table manuscripts(id uuid primary key default uuid_generate_v4(),user_id uuid references auth.users,author_name text not null,email text not null,phone text,title text not null,genre text,synopsis text,manuscript_file text,additional_notes text,status text default 'submitted' check(status in('submitted','in_review','shortlisted','accepted','declined')),created_at timestamptz default now());
create table orders(id uuid primary key default uuid_generate_v4(),user_id uuid references auth.users not null,total numeric(10,2) not null,status text default 'pending',created_at timestamptz default now());
create table order_items(id uuid primary key default uuid_generate_v4(),order_id uuid references orders on delete cascade,book_id uuid references books,quantity int default 1,price numeric(10,2));
create table blog_posts(id uuid primary key default uuid_generate_v4(),title text not null,slug text unique not null,content text,featured_image text,category text,published_at timestamptz,created_at timestamptz default now());
create table favorites(user_id uuid references auth.users on delete cascade,book_id uuid references books on delete cascade,created_at timestamptz default now(),primary key(user_id,book_id));
alter table manuscripts enable row level security;alter table orders enable row level security;alter table favorites enable row level security;
create policy "users submit manuscripts" on manuscripts for insert to authenticated with check(auth.uid()=user_id or user_id is null);
create policy "users view manuscripts" on manuscripts for select to authenticated using(auth.uid()=user_id);
create policy "users view orders" on orders for select to authenticated using(auth.uid()=user_id);
create policy "users manage favorites" on favorites for all to authenticated using(auth.uid()=user_id) with check(auth.uid()=user_id);
