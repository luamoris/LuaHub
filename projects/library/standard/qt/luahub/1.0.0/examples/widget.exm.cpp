/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: InfoCard

   Implements the widget.

   PUBLIC
   InfoCard::InfoCard(QWidget *parent): Creates the widget.
   void InfoCard::setTitle(const QString &title): Updates the title.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## HEADER
#include "InfoCard.hpp"


// ########## EXTERNAL
#include <QLabel>
#include <QPushButton>
#include <QVBoxLayout>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


InfoCard::InfoCard(QWidget *parent)
   : QWidget(parent), titleLabel_(new QLabel(this))
{

   auto *layout = new QVBoxLayout(this);
   auto *button = new QPushButton(tr("Open"), this);

   titleLabel_->setTextFormat(Qt::PlainText);
   titleLabel_->setWordWrap(true);
   layout->addWidget(titleLabel_);
   layout->addWidget(button);

   connect(button, &QPushButton::clicked, this, &InfoCard::activated);

}


void InfoCard::setTitle(const QString &title)
{

   titleLabel_->setText(title);

}
