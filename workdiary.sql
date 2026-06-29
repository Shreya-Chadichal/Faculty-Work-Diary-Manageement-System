--
-- PostgreSQL database dump
--

\restrict UzrnJ0aaex0RpaPIfcbhg3ayZue0ua2kWo63CvFie6affshxRi3vSJuG4Xupu1U

-- Dumped from database version 16.14 (Ubuntu 16.14-0ubuntu0.24.04.1)
-- Dumped by pg_dump version 16.14 (Ubuntu 16.14-0ubuntu0.24.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: departments; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.departments (
    id integer NOT NULL,
    name character varying(100)
);


ALTER TABLE public.departments OWNER TO postgres;

--
-- Name: departments_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.departments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.departments_id_seq OWNER TO postgres;

--
-- Name: departments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.departments_id_seq OWNED BY public.departments.id;


--
-- Name: faculty; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.faculty (
    id integer NOT NULL,
    name character varying(100),
    email character varying(100),
    password character varying(100),
    role character varying(20),
    dept_id integer,
    department character varying(50),
    subject_id integer,
    photo character varying(255),
    designation character varying(100),
    qualification text,
    experience text,
    area_of_interest text,
    date_of_joining date
);


ALTER TABLE public.faculty OWNER TO postgres;

--
-- Name: faculty_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.faculty_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.faculty_id_seq OWNER TO postgres;

--
-- Name: faculty_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.faculty_id_seq OWNED BY public.faculty.id;


--
-- Name: leave_requests; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.leave_requests (
    id integer NOT NULL,
    faculty_id integer,
    leave_date date,
    reason text,
    status character varying(20) DEFAULT 'pending'::character varying,
    approved_by integer
);


ALTER TABLE public.leave_requests OWNER TO postgres;

--
-- Name: leave_requests_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.leave_requests_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.leave_requests_id_seq OWNER TO postgres;

--
-- Name: leave_requests_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.leave_requests_id_seq OWNED BY public.leave_requests.id;


--
-- Name: sections; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.sections (
    id integer NOT NULL,
    name character varying(20)
);


ALTER TABLE public.sections OWNER TO postgres;

--
-- Name: sections_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.sections_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.sections_id_seq OWNER TO postgres;

--
-- Name: sections_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.sections_id_seq OWNED BY public.sections.id;


--
-- Name: subject_allocations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.subject_allocations (
    id integer NOT NULL,
    faculty_id integer,
    subject_id integer,
    assigned_by integer
);


ALTER TABLE public.subject_allocations OWNER TO postgres;

--
-- Name: subject_allocations_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.subject_allocations_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.subject_allocations_id_seq OWNER TO postgres;

--
-- Name: subject_allocations_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.subject_allocations_id_seq OWNED BY public.subject_allocations.id;


--
-- Name: subjects; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.subjects (
    id integer NOT NULL,
    subject_name character varying(100),
    subject_code character varying(20),
    semester integer,
    department_id integer,
    subject_type character varying(20),
    elective_group character varying(50)
);


ALTER TABLE public.subjects OWNER TO postgres;

--
-- Name: subjects_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.subjects_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.subjects_id_seq OWNER TO postgres;

--
-- Name: subjects_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.subjects_id_seq OWNED BY public.subjects.id;


--
-- Name: timetable; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.timetable (
    id integer NOT NULL,
    faculty_id integer,
    section character varying(10),
    subject character varying(100),
    day character varying(10),
    time_slot character varying(20),
    room character varying(20),
    topic text,
    present integer,
    absent integer,
    subject_id integer,
    section_id integer
);


ALTER TABLE public.timetable OWNER TO postgres;

--
-- Name: timetable_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.timetable_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.timetable_id_seq OWNER TO postgres;

--
-- Name: timetable_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.timetable_id_seq OWNED BY public.timetable.id;


--
-- Name: work_diary; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.work_diary (
    id integer NOT NULL,
    timetable_id integer,
    topic text,
    present integer,
    absent integer,
    entry_date date DEFAULT CURRENT_DATE,
    remarks character varying(200)
);


ALTER TABLE public.work_diary OWNER TO postgres;

--
-- Name: work_diary_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.work_diary_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.work_diary_id_seq OWNER TO postgres;

--
-- Name: work_diary_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.work_diary_id_seq OWNED BY public.work_diary.id;


--
-- Name: departments id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.departments ALTER COLUMN id SET DEFAULT nextval('public.departments_id_seq'::regclass);


--
-- Name: faculty id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faculty ALTER COLUMN id SET DEFAULT nextval('public.faculty_id_seq'::regclass);


--
-- Name: leave_requests id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.leave_requests ALTER COLUMN id SET DEFAULT nextval('public.leave_requests_id_seq'::regclass);


--
-- Name: sections id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sections ALTER COLUMN id SET DEFAULT nextval('public.sections_id_seq'::regclass);


--
-- Name: subject_allocations id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.subject_allocations ALTER COLUMN id SET DEFAULT nextval('public.subject_allocations_id_seq'::regclass);


--
-- Name: subjects id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.subjects ALTER COLUMN id SET DEFAULT nextval('public.subjects_id_seq'::regclass);


--
-- Name: timetable id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.timetable ALTER COLUMN id SET DEFAULT nextval('public.timetable_id_seq'::regclass);


--
-- Name: work_diary id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.work_diary ALTER COLUMN id SET DEFAULT nextval('public.work_diary_id_seq'::regclass);


--
-- Data for Name: departments; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.departments (id, name) FROM stdin;
1	MCA
2	CSE
3	ISE
4	ECE
\.


--
-- Data for Name: faculty; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.faculty (id, name, email, password, role, dept_id, department, subject_id, photo, designation, qualification, experience, area_of_interest, date_of_joining) FROM stdin;
1	Shreya	shreya@gmail.com	1234	faculty	1	\N	\N	\N	\N	\N	\N	\N	\N
57	Tanya	tanya@rvce.edu.in	1234	faculty	4	\N	\N	\N	\N	\N	\N	\N	\N
16	Ashwini	ashwini@rvce.edu.in	1234	faculty	2	\N	\N	\N	\N	\N	\N	\N	\N
50	Supriya	supriya@rvce.edu.in	1234	faculty	3	\N	\N	\N	\N	\N	\N	\N	\N
51	john doe	john@rvce.edu.in	1234	faculty	3	\N	\N	\N	\N	\N	\N	\N	\N
52	John	johndoe@rvce.edu.in	1234	faculty	3	\N	\N	\N	\N	\N	\N	\N	\N
53	Suprit	suprit@rvce.edu.in	1234	faculty	3	\N	\N	\N	\N	\N	\N	\N	\N
2	Dr. Jasmine KS	jasmine@rvce.edu	1234	HOD	1	\N	\N	jasmine.png	\N	\N	\N	\N	\N
14	Jasmine	jasmine@rvce.edu.in	1234	faculty	1	\N	\N	jasmine.png	\N	\N	\N	\N	\N
8	Dr. Usha J	usha@rvce.edu	1234	faculty	1	\N	\N	usha.png	Professor	MCA, Ph.D	Teaching: 26 years	Mobile Computing & Networking, Cyber Security, Cloud Computing	\N
7	Dr. Andhe Dharani	dharani@rvce.edu	1234	faculty	1	\N	\N	dharani.png	Professor	M.C.A., M.Phil., Ph.D.	Teaching: 23 Years	Image Processing, Machine Learning, Extended Reality	\N
5	Dr. Renuka Prasad	renuka@rvce.edu	1234	faculty	1	\N	\N	renuka.png	Associate Professor	M.C.A., M.Phil., Ph. D.	Teaching: 21 Years	Computer Networks Security, Free and Open Source Software, Internet of Things	\N
6	Dr. Chandrashekhar	chandra@rvce.edu	1234	faculty	1	\N	\N	chandrashe.png	Associate Professor	M.C.A., M.Phil., Ph. D.	Teaching: 19 Years, Technical: 15 Years	Information Retrieval, Data Mining	\N
4	Dr. Deepika K	deepika@rvce.edu	1234	faculty	1	\N	\N	deepika.png	Associate Professor	M.C.A., Ph. D.	Teaching: 12 Years	Internet of Things (IoT) & Intelligent Sensor Networks	\N
13	Dr. Mohan Aradhya	mohan@rvce.edu	1234	faculty	1	\N	\N	mohanaradhya.png	Assistant Professor	M.C.A., M.Tech, Ph. D.	Teaching: 18 Years	Operating System	\N
9	Dr. Divya TL	divya@rvce.edu	1234	faculty	1	\N	\N	divya.png	Assistant Professor	M.C.A., Ph. D.	Teaching: 17 Years	Software Engineering & Data Mining	\N
11	Prof. Saravanan C	saravanan@rvce.edu	1234	faculty	1	\N	\N	saravanan.png	Assistant Professor	M.C.A., Ph. D.	Teaching: 17 Years	Image Processing	\N
12	Prof. Chandrani	chandrani@rvce.edu	1234	faculty	1	\N	\N	chandrani.png	Assistant Professor	M.C.A., M.Tech, Ph. D.	Teaching: 16 Years	Computer Networks	\N
10	Prof. Savita Sheelavanth	savita@rvce.edu	1234	faculty	1	\N	\N	Savita Sheelavanth.png	Assistant Professor	M.C.A., Ph. D.	Teaching: 17 Years	Image Processing	\N
3	Dr. R Savitha	savitha@rvce.edu	1234	faculty	1	\N	\N	R Savitha.png	Assistant Professor	M.Sc(IT), Ph. D.	Teaching: 11 Years	Image Processing	\N
17	Principal RVCE	principal@rvce.edu.in	1234	PRINCIPAL	\N	\N	\N	/images/principal.jpg	\N	\N	\N	\N	\N
54	Rhea M	rhea@rvce.edu.in	1234	faculty	2	\N	\N	\N	\N	\N	\N	\N	\N
55	Prashanth	prashanth@rvce.edu.in	1234	faculty	1	\N	\N	\N	\N	\N	\N	\N	\N
56	Rhea	rheam@rvce.edu.in	1234	faculty	3	\N	\N	\N	\N	\N	\N	\N	\N
\.


--
-- Data for Name: leave_requests; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.leave_requests (id, faculty_id, leave_date, reason, status, approved_by) FROM stdin;
1	3	2026-05-27	fhr3bd 	Rejected	\N
\.


--
-- Data for Name: sections; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.sections (id, name) FROM stdin;
1	MCA1-B
2	MCA1-A
3	MCA2-A
4	MCA2-B
\.


--
-- Data for Name: subject_allocations; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.subject_allocations (id, faculty_id, subject_id, assigned_by) FROM stdin;
1	8	3	2
2	4	2	2
35	55	15	2
\.


--
-- Data for Name: subjects; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.subjects (id, subject_name, subject_code, semester, department_id, subject_type, elective_group) FROM stdin;
1	Cloud Computing	MCA24CC	2	1	ELECTIVE	PE1
2	Mobile App Dev	MCA24MAD	2	1	CORE	\N
3	Gen AI	MCA24GAI	2	1	ELECTIVE	PE2
4	MAD Lab	MCA24DTL	2	1	LAB	\N
5	Java Programming	MCA23JP	1	1	CORE	\N
6	Discrete Mathematical Structure	MCA23DMS	1	1	CORE	\N
7	Web Development	MCA23WD	1	1	CORE	\N
8	Skill Lab	MCA23SL	1	1	LAB	\N
9	Technical English	MCA23TE	1	1	CORE	\N
10	Data Science	MCA23DS	1	1	ELECTIVE	\N
11	Computer Networks	MCA23CN	1	1	ELECTIVE	\N
12	Design and Analysis of Algorithms	MCA24DAA	2	1	CORE	\N
13	Research Methodology	MCA24RM	2	1	CORE	\N
14	Agile Software Development	MCA24ASD	2	1	CORE	\N
15	Data Analytics	MCA24DA	2	1	ELECTIVE	PE1
16	Business Intelligence & Visualization	MCA24BIV	2	1	ELECTIVE	PE1
17	Internet of Things Applications	MCA24IOT	2	1	ELECTIVE	PE1
18	Cyber Security	MCA24CS	2	1	ELECTIVE	PE2
19	Extended Reality	MCA24XR	2	1	ELECTIVE	PE2
20	Software Testing	MCA24ST	2	1	ELECTIVE	PE2
21	Full Stack Application Development	MCA25FSAD	3	1	CORE	\N
22	DevOps Automation	MCA25DEV	3	1	CORE	\N
23	Advanced IoT	MCA25AIOT	3	1	ELECTIVE	\N
24	Deep Learning	MCA25DL	3	1	ELECTIVE	\N
25	Advanced Computer Networks	MCA25ACN	3	1	ELECTIVE	\N
26	Principles of UI/UX Design	MCA25UIUX	3	1	ELECTIVE	\N
27	Minor Project	MCA25MP	3	1	MANDATORY	\N
28	Internship	MCA25INT	3	1	MANDATORY	\N
29	Major Project	MCA26MAJ	4	1	MANDATORY	\N
30	Technical Seminar	MCA26SEM	4	1	MANDATORY	\N
31	Digital Marketing	MCA26DM	4	1	ELECTIVE	\N
32	Project Management	MCA26PM	4	1	ELECTIVE	\N
33	AI in Practice	MCA26AIP	4	1	ELECTIVE	\N
34	IT Security	MCA26ITS	4	1	ELECTIVE	\N
\.


--
-- Data for Name: timetable; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.timetable (id, faculty_id, section, subject, day, time_slot, room, topic, present, absent, subject_id, section_id) FROM stdin;
322	2	MCA1-A	MAD Lab	Friday	10-11	Lab1	frejwgnvjerw	12	8	4	2
301	3	MCA1-A	Cloud Computing	Monday	9-10	Room1	\N	\N	\N	1	2
302	3	MCA1-A	Cloud Computing	Monday	10-11	Room1	\N	\N	\N	1	2
303	3	MCA1-A	Cloud Computing	Monday	11-12	Room1	\N	\N	\N	1	2
304	2	MCA1-A	Mobile App Dev	Monday	1-2	Room1	\N	\N	\N	2	2
305	2	MCA1-A	Mobile App Dev	Monday	2-3	Room1	\N	\N	\N	2	2
306	2	MCA1-A	MAD Lab	Tuesday	9-10	Lab1	\N	\N	\N	4	2
307	2	MCA1-A	MAD Lab	Tuesday	10-11	Lab1	\N	\N	\N	4	2
308	2	MCA1-A	MAD Lab	Tuesday	11-12	Lab1	\N	\N	\N	4	2
320	2	MCA1-A	MAD Lab	Thursday	2-3	Lab1	\N	\N	\N	4	2
321	2	MCA1-A	MAD Lab	Friday	9-10	Lab1	\N	\N	\N	4	2
323	2	MCA1-A	MAD Lab	Friday	11-12	Lab1	\N	\N	\N	4	2
324	4	MCA1-A	Gen AI	Friday	1-2	Room1	\N	\N	\N	3	2
325	2	MCA1-A	MAD Lab	Friday	2-3	Lab1	\N	\N	\N	4	2
326	5	MCA1-B	MAD Lab	Monday	9-10	Lab1	\N	\N	\N	4	1
327	6	MCA1-B	Cloud Computing	Monday	10-11	Room1	\N	\N	\N	1	1
328	6	MCA1-B	Cloud Computing	Monday	11-12	Room1	\N	\N	\N	1	1
329	5	MCA1-B	MAD Lab	Monday	1-2	Lab1	\N	\N	\N	4	1
330	6	MCA1-B	Cloud Computing	Monday	2-3	Room1	\N	\N	\N	1	1
331	5	MCA1-B	Mobile App Dev	Tuesday	9-10	Room1	\N	\N	\N	2	1
332	6	MCA1-B	Cloud Computing	Tuesday	10-11	Room1	\N	\N	\N	1	1
333	6	MCA1-B	Cloud Computing	Tuesday	11-12	Room1	\N	\N	\N	1	1
334	7	MCA1-B	Gen AI	Tuesday	1-2	Room1	\N	\N	\N	3	1
335	7	MCA1-B	Gen AI	Tuesday	2-3	Room1	\N	\N	\N	3	1
336	7	MCA1-B	Gen AI	Wednesday	9-10	Room1	\N	\N	\N	3	1
337	7	MCA1-B	Gen AI	Wednesday	10-11	Room1	\N	\N	\N	3	1
338	5	MCA1-B	Mobile App Dev	Wednesday	11-12	Room1	\N	\N	\N	2	1
339	6	MCA1-B	Cloud Computing	Wednesday	1-2	Room1	\N	\N	\N	1	1
340	6	MCA1-B	Cloud Computing	Wednesday	2-3	Room1	\N	\N	\N	1	1
341	7	MCA1-B	Gen AI	Thursday	9-10	Room1	\N	\N	\N	3	1
342	5	MCA1-B	MAD Lab	Thursday	10-11	Lab1	\N	\N	\N	4	1
343	5	MCA1-B	MAD Lab	Thursday	11-12	Lab1	\N	\N	\N	4	1
344	5	MCA1-B	Mobile App Dev	Thursday	1-2	Room1	\N	\N	\N	2	1
345	6	MCA1-B	Cloud Computing	Thursday	2-3	Room1	\N	\N	\N	1	1
346	6	MCA1-B	Cloud Computing	Friday	9-10	Room1	\N	\N	\N	1	1
347	6	MCA1-B	Cloud Computing	Friday	10-11	Room1	\N	\N	\N	1	1
348	5	MCA1-B	Mobile App Dev	Friday	11-12	Room1	\N	\N	\N	2	1
349	7	MCA1-B	Gen AI	Friday	1-2	Room1	\N	\N	\N	3	1
350	6	MCA1-B	Cloud Computing	Friday	2-3	Room1	\N	\N	\N	1	1
386	1	MCA2-B	DevOps	Wednesday	9-10	Room1	\N	\N	\N	\N	4
387	11	MCA2-B	Minor Project	Wednesday	10-11	Lab1	\N	\N	\N	\N	4
388	11	MCA2-B	Minor Project	Wednesday	11-12	Lab1	\N	\N	\N	\N	4
389	12	MCA2-B	Full Stack	Wednesday	1-2	Room1	\N	\N	\N	\N	4
353	9	MCA2-A	Full Stack	Monday	11-12	Room1	react js	20	8	\N	3
362	9	MCA2-A	Full Stack	Wednesday	10-11	Room1	mongo db	34	10	\N	3
351	8	MCA2-A	Deep Learning	Monday	9-10	Room1	\N	\N	\N	\N	3
352	8	MCA2-A	Deep Learning	Monday	10-11	Room1	\N	\N	\N	\N	3
354	10	MCA2-A	DevOps	Monday	1-2	Room1	\N	\N	\N	\N	3
355	8	MCA2-A	Minor Project	Monday	2-3	Lab1	\N	\N	\N	\N	3
356	10	MCA2-A	DevOps	Tuesday	9-10	Room1	\N	\N	\N	\N	3
357	8	MCA2-A	Minor Project	Tuesday	10-11	Lab1	\N	\N	\N	\N	3
358	10	MCA2-A	DevOps	Tuesday	11-12	Room1	\N	\N	\N	\N	3
359	10	MCA2-A	DevOps	Tuesday	1-2	Room1	\N	\N	\N	\N	3
360	10	MCA2-A	DevOps	Tuesday	2-3	Room1	\N	\N	\N	\N	3
361	10	MCA2-A	DevOps	Wednesday	9-10	Room1	\N	\N	\N	\N	3
363	10	MCA2-A	DevOps	Wednesday	11-12	Room1	\N	\N	\N	\N	3
364	8	MCA2-A	Deep Learning	Wednesday	1-2	Room1	\N	\N	\N	\N	3
365	8	MCA2-A	Minor Project	Wednesday	2-3	Lab1	\N	\N	\N	\N	3
366	8	MCA2-A	Deep Learning	Thursday	9-10	Room1	\N	\N	\N	\N	3
367	9	MCA2-A	Full Stack	Thursday	10-11	Room1	\N	\N	\N	\N	3
368	9	MCA2-A	Full Stack	Thursday	11-12	Room1	\N	\N	\N	\N	3
369	8	MCA2-A	Minor Project	Thursday	1-2	Lab1	\N	\N	\N	\N	3
370	9	MCA2-A	Full Stack	Thursday	2-3	Room1	\N	\N	\N	\N	3
371	8	MCA2-A	Deep Learning	Friday	9-10	Room1	\N	\N	\N	\N	3
372	8	MCA2-A	Minor Project	Friday	10-11	Lab1	\N	\N	\N	\N	3
373	8	MCA2-A	Deep Learning	Friday	11-12	Room1	\N	\N	\N	\N	3
374	8	MCA2-A	Minor Project	Friday	1-2	Lab1	\N	\N	\N	\N	3
375	10	MCA2-A	DevOps	Friday	2-3	Room1	\N	\N	\N	\N	3
376	12	MCA2-B	Full Stack	Monday	9-10	Room1	\N	\N	\N	\N	4
377	11	MCA2-B	Minor Project	Monday	10-11	Lab1	\N	\N	\N	\N	4
378	11	MCA2-B	Deep Learning	Monday	11-12	Room1	\N	\N	\N	\N	4
379	11	MCA2-B	Minor Project	Monday	1-2	Lab1	\N	\N	\N	\N	4
380	11	MCA2-B	Deep Learning	Monday	2-3	Room1	\N	\N	\N	\N	4
381	11	MCA2-B	Minor Project	Tuesday	9-10	Lab1	\N	\N	\N	\N	4
382	11	MCA2-B	Deep Learning	Tuesday	10-11	Room1	\N	\N	\N	\N	4
383	12	MCA2-B	Full Stack	Tuesday	11-12	Room1	\N	\N	\N	\N	4
384	12	MCA2-B	Full Stack	Tuesday	1-2	Room1	\N	\N	\N	\N	4
385	11	MCA2-B	Minor Project	Tuesday	2-3	Lab1	\N	\N	\N	\N	4
390	11	MCA2-B	Deep Learning	Wednesday	2-3	Room1	\N	\N	\N	\N	4
391	11	MCA2-B	Minor Project	Thursday	9-10	Lab1	\N	\N	\N	\N	4
392	11	MCA2-B	Deep Learning	Thursday	10-11	Room1	\N	\N	\N	\N	4
393	11	MCA2-B	Minor Project	Thursday	11-12	Lab1	\N	\N	\N	\N	4
394	12	MCA2-B	Full Stack	Thursday	1-2	Room1	\N	\N	\N	\N	4
395	12	MCA2-B	Full Stack	Thursday	2-3	Room1	\N	\N	\N	\N	4
396	1	MCA2-B	DevOps	Friday	9-10	Room1	\N	\N	\N	\N	4
397	11	MCA2-B	Deep Learning	Friday	10-11	Room1	\N	\N	\N	\N	4
398	1	MCA2-B	DevOps	Friday	11-12	Room1	\N	\N	\N	\N	4
399	12	MCA2-B	Full Stack	Friday	1-2	Room1	\N	\N	\N	\N	4
310	2	MCA1-A	Mobile App Dev	Tuesday	2-3	Room1	\N	\N	\N	2	2
400	1	MCA2-B	DevOps	Friday	2-3	Room1	\N	\N	\N	\N	4
311	2	MCA1-A	Mobile App Dev	Wednesday	9-10	Room1	\N	\N	\N	2	2
312	4	MCA1-A	Gen AI	Wednesday	10-11	Room1	\N	\N	\N	3	2
313	2	MCA1-A	MAD Lab	Wednesday	11-12	Lab1	\N	\N	\N	4	2
314	4	MCA1-A	Gen AI	Wednesday	1-2	Room1	\N	\N	\N	3	2
315	3	MCA1-A	Cloud Computing	Wednesday	2-3	Room1	\N	\N	\N	1	2
316	2	MCA1-A	Mobile App Dev	Thursday	9-10	Room1	\N	\N	\N	2	2
317	3	MCA1-A	Cloud Computing	Thursday	10-11	Room1	\N	\N	\N	1	2
318	4	MCA1-A	Gen AI	Thursday	11-12	Room1	\N	\N	\N	3	2
319	3	MCA1-A	Cloud Computing	Thursday	1-2	Room1	\N	\N	\N	1	2
309	4	MCA1-A	Gen AI	Tuesday	1-2	Room1	esgrdht	12	5	3	2
\.


--
-- Data for Name: work_diary; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.work_diary (id, timetable_id, topic, present, absent, entry_date, remarks) FROM stdin;
1	353	react js	20	8	2026-06-15	
2	367	node js	16	8	2026-06-15	
3	326	IoT Introduction	20	4	2026-06-15	
4	312	Prompt Engineering	20	4	2026-06-18	
5	367	node js	35	5	2026-06-18	
6	368	events and event emmitters	35	2	2026-06-18	
7	370	node.js and npm	40	5	2026-06-18	
\.


--
-- Name: departments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.departments_id_seq', 4, true);


--
-- Name: faculty_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.faculty_id_seq', 57, true);


--
-- Name: leave_requests_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.leave_requests_id_seq', 1, true);


--
-- Name: sections_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.sections_id_seq', 4, true);


--
-- Name: subject_allocations_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.subject_allocations_id_seq', 35, true);


--
-- Name: subjects_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.subjects_id_seq', 37, true);


--
-- Name: timetable_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.timetable_id_seq', 400, true);


--
-- Name: work_diary_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.work_diary_id_seq', 7, true);


--
-- Name: departments departments_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.departments
    ADD CONSTRAINT departments_name_key UNIQUE (name);


--
-- Name: departments departments_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.departments
    ADD CONSTRAINT departments_pkey PRIMARY KEY (id);


--
-- Name: faculty faculty_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faculty
    ADD CONSTRAINT faculty_email_key UNIQUE (email);


--
-- Name: faculty faculty_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faculty
    ADD CONSTRAINT faculty_pkey PRIMARY KEY (id);


--
-- Name: leave_requests leave_requests_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.leave_requests
    ADD CONSTRAINT leave_requests_pkey PRIMARY KEY (id);


--
-- Name: sections sections_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sections
    ADD CONSTRAINT sections_name_key UNIQUE (name);


--
-- Name: sections sections_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sections
    ADD CONSTRAINT sections_pkey PRIMARY KEY (id);


--
-- Name: subject_allocations subject_allocations_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.subject_allocations
    ADD CONSTRAINT subject_allocations_pkey PRIMARY KEY (id);


--
-- Name: subjects subjects_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.subjects
    ADD CONSTRAINT subjects_name_key UNIQUE (subject_name);


--
-- Name: subjects subjects_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.subjects
    ADD CONSTRAINT subjects_pkey PRIMARY KEY (id);


--
-- Name: timetable timetable_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.timetable
    ADD CONSTRAINT timetable_pkey PRIMARY KEY (id);


--
-- Name: work_diary work_diary_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.work_diary
    ADD CONSTRAINT work_diary_pkey PRIMARY KEY (id);


--
-- Name: faculty fk_subject; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faculty
    ADD CONSTRAINT fk_subject FOREIGN KEY (subject_id) REFERENCES public.subjects(id);


--
-- Name: subject_allocations subject_allocations_assigned_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.subject_allocations
    ADD CONSTRAINT subject_allocations_assigned_by_fkey FOREIGN KEY (assigned_by) REFERENCES public.faculty(id);


--
-- Name: subject_allocations subject_allocations_faculty_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.subject_allocations
    ADD CONSTRAINT subject_allocations_faculty_id_fkey FOREIGN KEY (faculty_id) REFERENCES public.faculty(id);


--
-- Name: subject_allocations subject_allocations_subject_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.subject_allocations
    ADD CONSTRAINT subject_allocations_subject_id_fkey FOREIGN KEY (subject_id) REFERENCES public.subjects(id);


--
-- Name: work_diary work_diary_timetable_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.work_diary
    ADD CONSTRAINT work_diary_timetable_id_fkey FOREIGN KEY (timetable_id) REFERENCES public.timetable(id);


--
-- PostgreSQL database dump complete
--

\unrestrict UzrnJ0aaex0RpaPIfcbhg3ayZue0ua2kWo63CvFie6affshxRi3vSJuG4Xupu1U

