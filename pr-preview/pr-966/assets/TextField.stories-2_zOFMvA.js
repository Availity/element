import{j as e}from"./iframe-SJQ6Y9Dh.js";import{C as a}from"./TextField-CkyjArbK.js";import{B as s}from"./index-BGTSn0nv.js";import{P as l}from"./index-CIiV7ups.js";import{T as d}from"./index-D7XTPNLn.js";import{G as n}from"./index-rKZfAc4l.js";import{T as c,a as h}from"./Types-KT_38BI3.js";import{u as p,F as u}from"./index.esm-BWM2lk71.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DGGnBggS.js";import"./index-BK0sDuFW.js";import"./index-MVgG_W0q.js";import"./index-B2OizG19.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-9_xZ9h0C.js";import"./memoTheme-CoBKQtLZ.js";import"./styled-B0GV7rzD.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-LJrknFwU.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DT4WKKua.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-DlCjWH9Z.js";import"./SelectFocusSourceContext-8xCpZ4zC.js";import"./useSlot-BlnQAdvn.js";import"./mergeSlotProps-Cr_Nm17I.js";import"./useForkRef-Ddmm4oue.js";import"./useSlotProps-BkJxzfK_.js";import"./Popover-BgtX10eU.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-B2qG-P6_.js";import"./useTheme-B4s9SW2M.js";import"./utils-g4Wolpao.js";import"./TransitionGroupContext-C9oUDMrP.js";import"./useTimeout-CZ4mTec5.js";import"./getReactElementRef-BailgHSH.js";import"./mergeSlotProps-7fE_Rg_u.js";import"./debounce-Be36O1Ab.js";import"./Modal-Ctj-234A.js";import"./useEventCallback-B3NVY_QE.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Bx7vb7FH.js";import"./Fade-DwNNF2Gi.js";import"./Paper-HZfeyB_d.js";import"./List-CJvVa9BE.js";import"./utils-DoM3o7-Q.js";import"./useControlled-Dkd2B2B9.js";import"./createSvgIcon-DpK9xm01.js";import"./OutlinedInput-BUfsVBBF.js";import"./FormHelperText-BQcTCbig.js";import"./FormControlLabel-BX_LkErB.js";import"./Typography-BxRv51-4.js";import"./Switch-DM7A6xua.js";import"./SwitchBase-D8SgHbG6.js";import"./ButtonBase-CQDtJEfj.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-CvCJl2gS.js";import"./RadioGroup-B1pfAD7N.js";import"./FormGroup-DGVqYa7F.js";import"./Stack-CAeT3NaX.js";import"./styled-Dwmav77D.js";import"./Box-DjH9n2oW.js";import"./Divider-CSkhzN4H.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-YmQQsIf2.js";import"./FormControl-DxIytvxs.js";import"./isMuiElement-DYehtzUv.js";import"./Grid-B20-p7Ho.js";import"./IconButton-XDYe2lcj.js";import"./CircularProgress-D_I6sBxJ.js";import"./Tooltip-aVg46L90.js";import"./Button-BoJOtpds.js";import"./Container-CdeZXidD.js";const ze={title:"Form Components/Controlled Form/ControlledTextField",component:a,tags:["autodocs"],argTypes:{...h,...c,helperText:{type:"string",table:{category:"Input Props"}}}},o={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",showCharacterCount:!0}},i={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",helperText:"This is some helper text",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",displayOverflowMaxLength:!0,showCharacterCount:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledTextFieldProps) => {
    const methods = useForm({
      values: {
        [args.name]: ''
      }
    });
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledTextField {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledTextField',
    placeholder: 'Name',
    required: true,
    rules: {
      required: 'This field is required.',
      maxLength: {
        value: 10,
        message: 'Too long'
      }
    },
    label: 'TextField Label',
    showCharacterCount: true
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledTextFieldProps) => {
    const methods = useForm({
      values: {
        [args.name]: ''
      }
    });
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledTextField {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledTextField',
    helperText: 'This is some helper text',
    placeholder: 'Name',
    required: true,
    rules: {
      required: 'This field is required.',
      maxLength: {
        value: 10,
        message: 'Too long'
      }
    },
    label: 'TextField Label',
    displayOverflowMaxLength: true,
    showCharacterCount: true
  }
}`,...i.parameters?.docs?.source}}};const De=["_ControlledTextField","_ControlledTextFieldDisplayOverflow"];export{o as _ControlledTextField,i as _ControlledTextFieldDisplayOverflow,De as __namedExportsOrder,ze as default};
