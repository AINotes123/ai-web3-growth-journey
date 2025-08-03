import React from 'react';
import { GraduationCap, Briefcase, Lightbulb, BookOpen } from 'lucide-react';

export const TemplateSection: React.FC = () => {
  const templates = [
    {
      icon: GraduationCap,
      title: '学生模板',
      description: '适合学生笔记、复习总结、考试复习资料',
      color: 'text-blue-600 bg-blue-100',
    },
    {
      icon: Briefcase,
      title: '职场模板',
      description: '商务会议、项目规划、工作汇报专用',
      color: 'text-purple-600 bg-purple-100',
    },
    {
      icon: Lightbulb,
      title: '创意模板',
      description: '创意记录、头脑风暴、创新思路记录',
      color: 'text-green-600 bg-green-100',
    },
    {
      icon: BookOpen,
      title: '研究模板',
      description: '文献阅读、实验记录、研究心得记录',
      color: 'text-orange-600 bg-orange-100',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">为不同场景定制的笔记模板</h2>
          <p className="text-xl text-gray-600">选择适合您需求的模板，快速开始智能笔记之旅</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {templates.map((template, index) => (
            <div key={index} className="group">
              <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-md transition-all duration-200 hover:bg-white border border-gray-100">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${template.color} mb-6 group-hover:scale-110 transition-transform duration-200`}>
                  <template.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{template.title}</h3>
                <p className="text-gray-600 leading-relaxed">{template.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};