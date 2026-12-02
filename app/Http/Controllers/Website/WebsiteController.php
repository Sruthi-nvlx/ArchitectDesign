<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class WebsiteController extends Controller
{
    public function index()
    {
        return view('Website.index');
    }
    


    public function project_list()
    {
        return view('Website.project_list');
    }
    public function pes_uni_campus()
    {
        return view('Website.Projects.pes_uni_campus');
    }
    public function courtyard()
    {
        return view('Website.Projects.courtyard');
    }
    public function sjbit_student()
    {
        return view('Website.Projects.sjbit_student');
    }
    public function manjeshwar_beach_house()
    {
        return view('Website.Projects.manjeshwar_beach_house');
    }
    public function cafe()
    {
        return view('Website.Projects.cafe');
    }
    public function bgssap()
    {
        return view('Website.Projects.bgssap');
    }
     public function sjbit_institute()
    {
        return view('Website.Projects.sjbit_institute');
    }
     public function convention_center()
    {
        return view('Website.Projects.convention_center');
    }
    public function rajshekar_residence()
    {
        return view('Website.Projects.rajshekar_residence');
    }   



     public function journal()
    {
        return view('Website.journal');
    }
    public function journals_list()
    {
        return view('Website.journals_list');
    }
}
