import React from "react";
import {Link} from "@inertiajs/react";
import {ArrowLeft} from "lucide-react";

export default function SubjectHeader({subject, classroom}) {
    return (
        <div className="mb-6">
            <Link href={route('tenant.classrooms.show', classroom.id)} className="text-gray-500 hover:text-blue-600 flex items-center gap-2 mb-4 w-fit transition-colors">
                <ArrowLeft size={16}/>
                <span className="text-sm font-medium">Kembali ke Kelas: {classroom.name}</span>
            </Link>

            <div className="bg-white p-6 rounded-xl border shadow-sm flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{subject.name}</h1>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                        {subject.code && <p><span className="font-medium text-gray-500">Kode:</span> {subject.code}</p>}
                        {subject.lecturer && <p><span className="font-medium text-gray-500">Pengajar:</span> {subject.lecturer}</p>}
                        <p><span className="font-medium text-gray-500">Bobot:</span> {subject.sks > 0 ? `${subject.sks} SKS` : '-'}</p>
                        <p><span className="font-medium text-gray-500">Semester:</span> {subject.semester}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
